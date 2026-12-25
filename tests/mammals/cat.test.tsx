import { describe, expect, it } from "vitest";
import { CAT_INFO, CatSpinner } from "../../src/mammals/cat";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, keyframes, lightness, spinnerSetup } from "../helpers";

// The requirements in specs/033-cat/spec.md that can be verified from the structure. The look is
// verified with the videos and stills attached to the PR.

const setup = spinnerSetup(CatSpinner);
const MORPHS = ["brown-tabby", "red-tabby", "calico", "tuxedo", "black", "white"] as const;

/** The keyframes as a list of times (0 to 1) and declarations, in order of time. */
function timeline(css: string, name: string): { at: number; value: string }[] {
  return [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, times = "", value = ""]) =>
      times.split(",").map((time) => ({ at: Number.parseFloat(time) / 100, value })),
    )
    .sort((a, b) => a.at - b.at);
}

/** One number of every keyframe: what the first group of the pattern finds. */
function track(css: string, name: string, pattern: RegExp): { at: number; is: number }[] {
  return timeline(css, name).map(({ at, value }) => {
    const found = pattern.exec(value)?.[1];
    expect(found, `${name} at ${at}`).toBeDefined();
    return { at, is: Number(found) };
  });
}

const ROTATE = /rotate\((-?[\d.]+)deg\)/;
const SHIFT = /translateY\((-?[\d.]+)(?:px)?\)/;

/** The value of a track at a time, on a straight line between two keyframes. */
function valueAt(steps: { at: number; is: number }[], time: number): number {
  const next = steps.findIndex((step) => step.at >= time);
  const [a, b] = [steps[Math.max(next - 1, 0)], steps[next]];
  if (!a || !b) throw new Error(`no keyframe at ${time}`);
  return a.at === b.at ? b.is : a.is + ((b.is - a.is) * (time - a.at)) / (b.at - a.at);
}

/** Joints of the tail after the root: those of the middle, then those of the tip. */
const JOINTS = 8;

/** The directions of the pieces of the tail in degrees (0: backward, -90: up), from the root on. */
function tailAt(css: string, time: number): number[] {
  const at = (name: string) => valueAt(track(css, name, ROTATE), time);
  let direction = at("rs-ct-root");
  const directions = [direction];
  for (const name of ["rs-ct-mid", "rs-ct-tip"]) {
    const turn = at(name);
    for (let i = 0; i < JOINTS; i++) directions.push((direction += turn));
  }
  return directions;
}

/** The direction of the last piece of the tail. */
const tipAt = (css: string, time: number) => tailAt(css, time).at(-1) ?? Number.NaN;

/** A point turned around another, clockwise on the screen. */
function turned([x, y]: number[], [cx, cy]: number[], degrees: number): [number, number] {
  const [dx, dy, a] = [(x ?? 0) - (cx ?? 0), (y ?? 0) - (cy ?? 0), (degrees * Math.PI) / 180];
  return [
    (cx ?? 0) + dx * Math.cos(a) - dy * Math.sin(a),
    (cy ?? 0) + dx * Math.sin(a) + dy * Math.cos(a),
  ];
}

/** Where the near foreleg is at a time of the kneading: elbow, wrist and the turn of the paw. */
function forelegAt(css: string, time: number) {
  const joint = (name: string) =>
    (new RegExp(`\\.rs-ct-${name}\\{transform-origin:([\\d.]+)px ([\\d.]+)px\\}`).exec(css) ?? [])
      .slice(1)
      .map(Number);
  const [shoulder = [], elbow = [], wrist = []] = ["l2", "e2", "p2"].map(joint);
  const [arm = 0, bend = 0, paw = 0] = ["arm", "elbow", "paw"].map((name) =>
    valueAt(track(css, `rs-ct-${name}`, ROTATE), time),
  );
  return {
    elbow: turned(elbow, shoulder, arm),
    wrist: turned(turned(wrist, elbow, bend), shoulder, arm),
    bend,
    tilt: arm + bend + paw,
  };
}

const MOVES = Array.from({ length: 101 }, (_, i) => i / 100);

describe("Cat", () => {
  describeSpinnerContract(CatSpinner, CAT_INFO, {
    spec: "033-cat",
    scientificName: "Felis catus",
    behaviors: { "tail-up": 4, "slow-blink": 5, knead: 2 },
    morphs: [...MORPHS],
    primary: "body",
    secondary: "mark",
  });

  /** The artwork without the rim and the edges that are drawn under it. */
  const drawn = (frame: HTMLElement, selector: string) =>
    [...frame.querySelectorAll(selector)].filter((part) => !part.closest(".rs-ct-edge,.rs-ct-hem"));

  it("FR-001, FR-002, FR-003: two ears, two eyes, four paws and one tail, and nothing unknown", () => {
    const { frame } = setup();
    const count: Record<string, number> = {};
    for (const shape of drawn(frame, "path,ellipse,circle,line,polygon,rect,use")) {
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
    const { frame } = setup();
    const toes = drawn(frame, ".rs-ct-ln").filter((line) =>
      /^(M[\d.]+ 90V[\d.]+)+$/.test(line.getAttribute("d") ?? ""),
    );
    expect(toes.map((line) => line.getAttribute("d")?.match(/M/g)?.length)).toEqual([3, 3]);
  });

  it("FR-004: the pupils are upright ellipses, wider than a slit", () => {
    const { frame } = setup();
    for (const pupil of drawn(frame, ".rs-ct-pupil")) {
      const [rx, ry] = ["rx", "ry"].map((name) => Number(pupil.getAttribute(name)));
      expect(ry).toBeGreaterThan(rx ?? 0);
      expect(rx).toBeGreaterThan((ry ?? 0) / 2);
    }
  });

  it("FR-005: the tail hangs at rest, rises to a pole, is held, and sinks to where it began", () => {
    const { css } = setup();
    const rest = tailAt(css, 0);
    expect(tailAt(css, 1)).toEqual(rest);
    expect(rest[0]).toBeGreaterThan(30);
    expect(Math.max(...rest)).toBeLessThan(90);
    const upright = MOVES.filter((time) =>
      tailAt(css, time)
        .slice(0, 1 + JOINTS)
        .every((direction) => Math.abs(direction + 90) <= 10),
    );
    // Held in one go, for more than a second of the four
    expect(Math.max(...upright) - Math.min(...upright)).toBeGreaterThan(0.25);
    expect(upright).toHaveLength(
      Math.round((Math.max(...upright) - Math.min(...upright)) * 100) + 1,
    );
    // The tip bends over once the tail is up, forward, and only the tip
    const bent = MOVES.filter((time) => tipAt(css, time) < -130);
    expect(Math.min(...bent)).toBeGreaterThan(Math.min(...upright));
    expect(Math.max(...bent)).toBeLessThan(Math.max(...upright));
    // The root leads: halfway up, the tip still hangs behind it
    const half = MOVES.find((time) => (tailAt(css, time)[0] ?? 0) < -45) ?? 0;
    expect(tipAt(css, half)).toBeGreaterThan(45);
  });

  it("FR-005, FR-006: the root goes up once and down once, no faster than a relaxed tail", () => {
    const { css } = setup();
    const root = track(css, "rs-ct-root", ROTATE);
    // It does not swing: apart from settling by a few degrees, one way up, then one way down
    const turns = root.slice(1).map((step, i) => step.is - (root[i]?.is ?? 0));
    const signs = turns.filter((turn) => Math.abs(turn) > 4).map(Math.sign);
    expect(signs.join(" ")).toMatch(/^(-1 )+1( 1)*$/);
    for (const [i, turn] of turns.entries()) {
      const seconds = ((root[i + 1]?.at ?? 0) - (root[i]?.at ?? 0)) * 4;
      if (turn !== 0) expect(Math.abs(turn) / seconds).toBeLessThan(450);
    }
  });

  it("FR-005, SC-002: the tail stays inside the frame all the way", () => {
    const { frame, css } = setup();
    const place = drawn(frame, ".rs-ct-t0")[0]?.parentElement?.getAttribute("transform") ?? "";
    const [, x = "", y = "", scale = ""] =
      /^translate\((\S+) (\S+)\) scale\((\S+)\)$/.exec(place) ?? [];
    const half =
      (Number(/\.rs-ct-edge \.rs-ct-tail\{[^}]*stroke-width:([\d.]+)/.exec(css)?.[1]) / 2) *
      Number(scale);
    expect(half).toBeGreaterThan(0);
    const lengths = drawn(frame, ".rs-ct-tail").map((piece) =>
      Number(/^M0 0H([\d.]+)$/.exec(piece.getAttribute("d") ?? "")?.[1]),
    );
    // Every piece begins where the one before ends
    const step = Number(/\.rs-ct-t\{transform:translateX\(([\d.]+)px\)/.exec(css)?.[1]);
    expect(new Set(lengths.slice(0, -1))).toEqual(new Set([step]));
    for (const time of MOVES) {
      let [px, py] = [Number(x), Number(y)];
      const directions = tailAt(css, time);
      expect(directions).toHaveLength(lengths.length);
      for (const [i, direction] of directions.entries()) {
        const turn = (direction * Math.PI) / 180;
        px += (lengths[i] ?? 0) * Number(scale) * Math.cos(turn);
        py += (lengths[i] ?? 0) * Number(scale) * Math.sin(turn);
        expect(px + half, `right at ${time}`).toBeLessThanOrEqual(100);
        expect(py - half, `top at ${time}`).toBeGreaterThanOrEqual(0);
        expect(py + half, `bottom at ${time}`).toBeLessThanOrEqual(96);
      }
    }
  });

  it("FR-002: the tail bends in a curve: no joint turns so far that it shows a corner", () => {
    const { css } = setup();
    for (const name of ["rs-ct-mid", "rs-ct-tip", "rs-ct-curl"]) {
      for (const { at, is } of track(css, name, ROTATE)) {
        expect(Math.abs(is), `${name} at ${at}`).toBeLessThanOrEqual(20);
      }
    }
  });

  it("FR-006: the paws stay where they are while the tail or the eyes move", () => {
    for (const behavior of ["tail-up", "slow-blink"] as const) {
      const { frame, css } = setup({ behavior });
      for (const part of drawn(frame, ".rs-ct-leg,.rs-ct-far,.rs-ct-sock,.rs-ct-f")) {
        if (part.closest(".rs-ct-head")) continue;
        for (let e: Element | null = part; e && e.tagName !== "svg"; e = e.parentElement) {
          expect(appliedMotion(e, css)).toBeUndefined();
        }
      }
    }
  });

  it("FR-007: two half-blinks, then the eyes close, stay closed and open slowly", () => {
    const { frame, css } = setup({ behavior: "slow-blink" });
    const lids = drawn(frame, ".rs-ct-lid");
    expect(lids).toHaveLength(2);
    // Both eyes together
    const [left, right] = lids.map((lid) => appliedMotion(lid, css));
    expect(left).toEqual({ name: "rs-ct-blink", seconds: 5, delay: 0 });
    expect(right).toEqual(left);
    const steps = track(css, "rs-ct-blink", SHIFT);
    const open = Math.min(...steps.map((step) => step.is));
    expect(css).toMatch(new RegExp(`\\.rs-ct-lid\\{transform:translateY\\(${open}px\\)\\}`));
    const kinds = steps.map(({ is }) => (is === open ? "open" : is === 0 ? "closed" : "half"));
    expect(kinds.join(" ")).toBe("open open half open open half open open closed closed open open");
    for (const { is } of steps.filter((_, i) => kinds[i] === "half")) {
      expect(is / open).toBeGreaterThan(0.35);
      expect(is / open).toBeLessThan(0.65);
    }
    const at = (i: number) => (steps[i]?.at ?? Number.NaN) * 5;
    for (const i of [2, 5]) expect(at(i) - at(i - 1)).toBeGreaterThanOrEqual(0.25); // no flicker
    expect(at(8) - at(7)).toBeGreaterThanOrEqual(0.6);
    expect(at(9) - at(8)).toBeGreaterThanOrEqual(0.6);
    expect(at(10) - at(9)).toBeGreaterThan(at(8) - at(7));
  });

  it("FR-007: the head sinks and the tip of the tail curls slowly while the eyes are closed", () => {
    const { frame, css } = setup({ behavior: "slow-blink" });
    const motion = (part: string) => appliedMotion(drawn(frame, part)[0] as Element, css);
    expect(motion(".rs-ct-head")).toEqual({ name: "rs-ct-nod", seconds: 5, delay: 0 });
    expect(motion(".rs-ct-u")).toEqual({ name: "rs-ct-curl", seconds: 5, delay: 0 });
    // Only the tip: the root and the middle lie still
    expect(motion(".rs-ct-t0")).toBeUndefined();
    expect(motion(".rs-ct-t")).toBeUndefined();
    const nod = track(css, "rs-ct-nod", SHIFT);
    const curl = track(css, "rs-ct-curl", ROTATE);
    const closed = track(css, "rs-ct-blink", SHIFT).filter((step) => step.is === 0);
    const middle = ((closed[0]?.at ?? 0) + (closed.at(-1)?.at ?? 0)) / 2;
    // Deep enough to be seen in an icon
    expect(valueAt(nod, middle)).toBeGreaterThanOrEqual(3);
    expect(valueAt(nod, middle)).toBe(Math.max(...nod.map((step) => step.is)));
    expect(Math.abs(valueAt(curl, middle) - valueAt(curl, 0)) * JOINTS).toBeGreaterThan(60);
    expect(css).toContain(`.rs-ct-u{transform:translateX(2.5px) rotate(${valueAt(curl, 0)}deg)}`);
    // It curls once and uncurls once, and never lashes
    const turns = curl.slice(1).map((step, i) => step.is - (curl[i]?.is ?? 0));
    expect(turns.filter(Boolean).map(Math.sign)).toEqual([-1, 1]);
    for (const [i, turn] of turns.entries()) {
      const seconds = ((curl[i + 1]?.at ?? 0) - (curl[i]?.at ?? 0)) * 5;
      expect((Math.abs(turn) * JOINTS) / seconds).toBeLessThan(120);
    }
  });

  it("FR-007: a lid covers its eye when it is closed and leaves it free when it is open", () => {
    const { frame, css } = setup();
    const open = Number(/\.rs-ct-lid\{transform:translateY\((-[\d.]+)px\)\}/.exec(css)?.[1]);
    const eyes = drawn(frame, ".rs-ct-iris");
    drawn(frame, ".rs-ct-lid").forEach((lid, i) => {
      const eye = eyes[i] as Element;
      expect(eye.compareDocumentPosition(lid) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      const [cx, cy, rx, ry] = ["cx", "cy", "rx", "ry"].map((name) =>
        Number(eye.getAttribute(name)),
      ) as [number, number, number, number];
      const n = (lid.getAttribute("d")?.match(/-?[\d.]+/g) ?? []).map(Number);
      // M x0 y0 C x0 c x1 c x1 y0 V side Q mid pull x0 side Z
      const [x0 = 0, y0 = 0, , c = 0, , , x1 = 0, , side = 0, , pull = 0] = n;
      const top = (y0 + 3 * c) / 4; // the highest point of the curve
      const edge = (side + pull) / 2; // the lower edge in the middle of the eye
      expect(Math.min(x0, x1)).toBeLessThan(cx - rx - 0.5);
      expect(Math.max(x0, x1)).toBeGreaterThan(cx + rx + 0.5);
      expect(top - 0.3).toBeLessThanOrEqual(cy - ry - 0.5);
      expect(edge).toBeGreaterThanOrEqual(cy + ry + 0.5);
      expect(edge + open).toBeLessThanOrEqual(cy - ry);
    });
  });

  it("FR-008: the forepaws press in turn, half a cycle apart, and one of them always carries weight", () => {
    const { frame, css } = setup({ behavior: "knead" });
    for (const [joint, name] of [
      ["l", "arm"],
      ["e", "elbow"],
      ["p", "paw"],
    ] as const) {
      const [far, near] = [1, 2].map((side) =>
        appliedMotion(drawn(frame, `.rs-ct-${joint}${side}`)[0] as Element, css),
      );
      expect(near).toEqual({ name: `rs-ct-${name}`, seconds: 2, delay: 0 });
      expect(far).toEqual({ ...near, delay: -1 });
    }
    const legs = MOVES.map((time) => ({ time, ...forelegAt(css, time) }));
    const down = Math.max(...legs.map((leg) => leg.wrist[1]));
    const pressed = legs.filter((leg) => leg.wrist[1] > down - 0.01);
    for (const time of MOVES) {
      const other = (time + 0.5) % 1;
      expect(
        [time, other].some((t) => pressed.some((leg) => Math.abs(leg.time - t) < 0.001)),
        `a paw is down at ${time}`,
      ).toBe(true);
    }
    // The paw that presses does not slide, and lies flat
    for (const leg of pressed) {
      expect(leg.wrist[0]).toBeCloseTo(pressed[0]?.wrist[0] ?? Number.NaN, 5);
      expect(leg.tilt).toBeCloseTo(0, 5);
    }
    expect(down - Math.min(...legs.map((leg) => leg.wrist[1]))).toBeGreaterThanOrEqual(6);
  });

  it("FR-008: the lifted foreleg folds: the shoulder stays, the elbow bends, the paw hangs", () => {
    const { frame, css } = setup({ behavior: "knead" });
    // Turns only. A leg that is shifted would slide into the trunk
    for (const name of ["rs-ct-arm", "rs-ct-elbow", "rs-ct-paw"]) {
      expect(keyframes(css, name)).not.toContain("translate");
    }
    const legs = MOVES.map((time) => forelegAt(css, time));
    const lifted = legs.reduce((a, b) => (b.wrist[1] < a.wrist[1] ? b : a));
    const pressed = legs[0] as (typeof legs)[number];
    expect(lifted.bend - pressed.bend).toBeGreaterThan(45);
    expect(lifted.elbow[0]).toBeGreaterThan(pressed.elbow[0]); // backward
    expect(lifted.wrist[0]).toBeLessThan(lifted.elbow[0]); // the forearm points forward
    expect(lifted.wrist[1]).toBeGreaterThan(72.4); // the wrist stays below the belly
    expect(lifted.tilt).toBeLessThan(-15); // the toes point down
    // The parts hang on each other, and the bars go with the forearm
    for (const leg of drawn(frame, ".rs-ct-l1,.rs-ct-l2")) {
      const forearm = leg.querySelector(".rs-ct-e1,.rs-ct-e2");
      expect(forearm?.querySelector(".rs-ct-p1,.rs-ct-p2")).toBeTruthy();
      expect(forearm?.querySelector(".rs-ct-fa")).toBeTruthy();
      expect(leg.querySelectorAll(".rs-ct-st").length).toBe(
        forearm?.querySelectorAll(".rs-ct-st").length,
      );
    }
  });

  it("FR-008: the cushion is there only while kneading, and gives way under the paw that presses", () => {
    const { frame, css } = setup({ behavior: "knead" });
    expect(css).toMatch(/\.rs-ct-mat\{[^}]*display:none\}/);
    expect(css.match(/[^}]*rs-ct-mat\{display:inline\}/g)).toEqual([
      "\n.rs-ct-b-knead .rs-ct-mat{display:inline}",
    ]);
    for (const [leg, half] of [
      [".rs-ct-l1", ".rs-ct-q1"],
      [".rs-ct-l2", ".rs-ct-q2"],
    ] as const) {
      const [paw, dent] = [leg, half].map((part) =>
        appliedMotion(drawn(frame, part)[0] as Element, css),
      );
      expect(dent?.name).toBe("rs-ct-dent");
      expect(dent?.delay).toBe(paw?.delay);
    }
    const swell = track(css, "rs-ct-dent", /scaleY\(([\d.]+)\)/);
    const bend = track(css, "rs-ct-elbow", ROTATE);
    // Highest when the paw above it is highest
    const top = (steps: typeof swell) =>
      steps.find((step) => step.is === Math.max(...steps.map((s) => s.is)))?.at;
    expect(top(swell)).toBe(top(bend));
    // The hind legs do not knead
    for (const rule of css.matchAll(/\.rs-ct-b-knead ([^{]+)\{[^}]*animation/g)) {
      expect(rule[1]).toMatch(/^\.rs-ct-(l|e|p|q|head)/);
    }
  });

  it("FR-009: the mouth is a closed line, and neither the ears nor the mouth move on their own", () => {
    const { frame, css } = setup();
    for (const part of drawn(frame, ".rs-ct-pink,.rs-ct-ln,.rs-ct-lt")) {
      expect(part.getAttribute("class")).not.toMatch(/ /);
    }
    expect(css).not.toMatch(/rs-ct-(pink|lt|ln)\{[^}]*(animation|transform)/);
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
    const { frame, css } = setup();
    const width = (name: string) =>
      Number(new RegExp(`\\.rs-ct-${name}\\{[^}]*stroke-width:([\\d.]+)`).exec(css)?.[1]);
    const rings = drawn(frame, ".rs-ct-t0 .rs-ct-st");
    expect(rings.length).toBeGreaterThanOrEqual(4);
    for (const ring of rings) {
      const [, from, to] =
        /^M[\d.]+ (-?[\d.]+)V(-?[\d.]+)$/.exec(ring.getAttribute("d") ?? "") ?? [];
      const reach = Math.max(-Number(from), Number(to)) + width("st") / 2;
      expect(Math.min(-Number(from), Number(to)) + width("st") / 2).toBeLessThan(width("tail") / 2);
      expect(reach).toBeLessThanOrEqual(width("tail") / 2);
      // No piece of the tail is drawn over it
      for (let next = ring.nextElementSibling; next; next = next.nextElementSibling) {
        expect(next.matches(".rs-ct-tail") || next.querySelector(".rs-ct-tail")).toBeFalsy();
      }
    }
  });

  it("FR-010: the whiskers do not show on the stripes and lines that are cut out in mono", () => {
    const { frame } = setup({ variant: "mono" });
    const whiskers = drawn(frame, ".rs-ct-hr")[0] as Element;
    const numbers = (path?: Element) =>
      (path?.getAttribute("d")?.match(/-?[\d.]+/g) ?? []).map(Number);
    const xs = (path?: Element) => numbers(path).filter((_, i) => i % 2 === 0);
    // They end before the first stripe of the flank, and the jaw is drawn over them
    const stripes = drawn(frame, ".rs-ct-bar")[0];
    expect(Math.max(...xs(whiskers)) + 0.4).toBeLessThan(Math.min(...xs(stripes)) + 1);
    const jaw = drawn(frame, ".rs-ct-head .rs-ct-ln").at(-1) as Element;
    expect(xs(jaw)[0]).toBeGreaterThan(40);
    expect(whiskers.compareDocumentPosition(jaw) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("FR-010: in mono an edge parts the near foreleg from the far one while kneading", () => {
    const { frame, css } = setup({ behavior: "knead", variant: "mono" });
    const edge = frame.querySelector(".rs-ct-hem .rs-ct-l2") as Element;
    const trunk = drawn(frame, ".rs-ct-f")[0] as Element;
    // Over the far leg, under the trunk, and it moves with the leg
    expect(edge.compareDocumentPosition(trunk) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(
      (drawn(frame, ".rs-ct-l1")[0] as Element).compareDocumentPosition(edge) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(appliedMotion(edge, css)).toEqual(
      appliedMotion(drawn(frame, ".rs-ct-l2")[0] as Element, css),
    );
  });

  it("FR-011: the coats: stripes darker than the body, three colors, white parts, one color", () => {
    const color = (morph: (typeof MORPHS)[number], name: string) =>
      setup({ morph }).frame.style.getPropertyValue(`--rs-${name}`);
    for (const morph of ["brown-tabby", "red-tabby"] as const) {
      expect(lightness(color(morph, "mark"))).toBeLessThan(lightness(color(morph, "body")) - 100);
      expect(lightness(color(morph, "light"))).toBeGreaterThan(lightness(color(morph, "body")));
    }
    for (const morph of MORPHS) {
      const patched = morph === "calico";
      expect(color(morph, "patcha") === "var(--rs-body)").toBe(!patched);
      expect(color(morph, "patchb") === "var(--rs-body)").toBe(!patched);
      // Coats close to black or white have a rim
      expect(color(morph, "edge") === "transparent").toBe(morph.endsWith("tabby"));
    }
    expect(lightness(color("tuxedo", "light"))).toBeGreaterThan(
      lightness(color("tuxedo", "body")) + 300,
    );
    expect(setup().css).toMatch(/\.rs-ct-m-tuxedo \.rs-ct-blz,[^{]*\{fill:var\(--rs-light\)\}/);
    expect(color("black", "light")).toBe("var(--rs-body)");
    expect(color("white", "light")).toBe("var(--rs-body)");
  });
});
