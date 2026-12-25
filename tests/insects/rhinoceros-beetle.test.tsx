import { describe, expect, it } from "vitest";
import {
  RHINOCEROS_BEETLE_INFO,
  RhinocerosBeetleSpinner,
} from "../../src/insects/rhinoceros-beetle";
import { describeSpinnerContract } from "../contract";
import { appliedMotion, keyframes, lightness, spinnerSetup } from "../helpers";

// The requirements in specs/034-rhinoceros-beetle/spec.md that can be verified from the structure. The
// look is verified with the videos and stills attached to the PR.

const setup = spinnerSetup(RhinocerosBeetleSpinner);

type Point = [number, number];
/** What the functions of a transform (and the opacity) say. */
type Pose = { x: number; y: number; turn: number; size: number; opacity: number };

const LEGS = ["n1", "n2", "n3", "f1", "f2", "f3"];

/** Reads the functions of a transform. The angles of the legs are looked up in `vars`. */
function pose(value: string, vars: Record<string, number> = {}): Pose {
  const plain = value
    .replace(/calc\(var\((--[\w-]+)\)\*([\d.]+)\)/g, (_, n, k) =>
      `${vars[n] ?? NaN}`.concat(`*${k}`),
    )
    .replace(/var\((--[\w-]+)\)/g, (_, name) => `${vars[name] ?? NaN}`);
  const [, turn = "0", factor = "1"] =
    /rotate\((-?[\d.]+)(?:deg)?(?:\*([\d.]+))?\)/.exec(plain) ?? [];
  const [, x = "0", y = "0"] = /translate\((-?[\d.]+)px,(-?[\d.]+)px\)/.exec(plain) ?? [];
  const size = /scale\((-?[\d.]+)/.exec(plain)?.[1] ?? "1";
  const opacity = /opacity:([\d.]+)/.exec(plain)?.[1] ?? "1";
  expect(plain).not.toContain("NaN");
  return {
    x: Number(x),
    y: Number(y),
    turn: Number(turn) * Number(factor),
    size: Number(size),
    opacity: Number(opacity),
  };
}

/** The keyframes as a list of times (0 to 1) and poses, in order of time. */
function timeline(css: string, name: string, vars?: Record<string, number>) {
  return [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, times = "", value = ""]) =>
      times.split(",").map((time) => ({ at: Number.parseFloat(time) / 100, ...pose(value, vars) })),
    )
    .sort((a, b) => a.at - b.at);
}

/** The declarations of the rule with exactly this selector. */
function rule(css: string, selector: string): string {
  const body = css.split("\n").find((line) => line.startsWith(`${selector}{`));
  if (body === undefined) throw new Error(`no rule ${selector}`);
  return body.slice(selector.length + 1, -1);
}

function origin(css: string, selector: string): Point {
  const [, x, y] = /transform-origin:([\d.]+)px ([\d.]+)px/.exec(rule(css, selector)) ?? [];
  return [Number(x), Number(y)];
}

function turned([x, y]: Point, [a, b]: Point, degrees: number): Point {
  const t = (degrees * Math.PI) / 180;
  return [
    a + (x - a) * Math.cos(t) - (y - b) * Math.sin(t),
    b + (x - a) * Math.sin(t) + (y - b) * Math.cos(t),
  ];
}

/** The numbers of a path that is written with absolute M and L only. */
function points(element: Element | null | undefined): Point[] {
  const d = element?.getAttribute("d") ?? "";
  return [...d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
}

/** How far the upper end of a leg is from its place on the body, for one pose of both. */
function gap(
  frame: HTMLElement,
  css: string,
  leg: string,
  body: Pose,
  shin: number,
  thigh: number,
) {
  const ankle = origin(css, `.rs-rb-${leg}t`);
  const knee = origin(css, `.rs-rb-${leg}f`);
  const hip = points(frame.querySelector(`.rs-rb-${leg}f`)).at(-1) as Point;
  const [hx, hy] = turned(turned(hip, knee, thigh), ankle, shin);
  const [bx, by] = turned(hip, origin(css, ".rs-rb-trunk"), body.turn);
  return Math.hypot(hx - bx - body.x, hy - by - body.y);
}

function angles(css: string, part: string): Record<string, number> {
  return Object.fromEntries(
    [...rule(css, part).matchAll(/(--rs-rb-\w+):(-?[\d.]+)deg/g)].map((m) => [m[1], Number(m[2])]),
  );
}

/** The parts of the animal, without their second copies in the rim behind it. */
function own(frame: HTMLElement, selector: string): Element[] {
  return [...frame.querySelectorAll(selector)].filter((e) => !e.closest(".rs-rb-edge"));
}

/** The contrast ratio of WCAG between two colors written as #rrggbb. */
function contrast(a: string, b: string): number {
  const [high = 0, low = 0] = [a, b]
    .map((hex) => {
      const [red = 0, green = 0, blue = 0] = [1, 3, 5].map((i) => {
        const v = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
        return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    })
    .sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

describe("Japanese rhinoceros beetle", () => {
  describeSpinnerContract(RhinocerosBeetleSpinner, RHINOCEROS_BEETLE_INFO, {
    spec: "034-rhinoceros-beetle",
    scientificName: "Trypoxylus dichotomus",
    behaviors: { "horn-pry": 3.2, "sap-feed": 2.4, "wing-spread": 5 },
    morphs: ["normal", "red", "black"],
    primary: "body",
    secondary: "horn",
  });

  it("FR-002: the horn of the head forks twice into four tips, and only it moves with the head", () => {
    const { frame } = setup();
    const head = frame.querySelector(".rs-rb-head");
    const arms = points(head?.querySelector(".rs-rb-arm"));
    const tips = head?.querySelector(".rs-rb-tip")?.getAttribute("d") ?? "";
    expect(head?.querySelector(".rs-rb-arm")?.getAttribute("d")?.match(/M/g)).toHaveLength(2);
    expect(arms[0]).toEqual(arms[1]); // both arms leave the same fork
    expect(tips.match(/M/g)).toHaveLength(4);
    expect(head?.querySelector(".rs-rb-crest")).toBeNull();
  });

  it("FR-003: the horn of the thorax is fixed, about a third as long, with one fork", () => {
    const { frame, css } = setup();
    const crest = frame.querySelector(".rs-rb-crest");
    expect(crest?.getAttribute("d")?.match(/M/g)).toHaveLength(2);
    for (const behavior of ["horn-pry", "sap-feed", "wing-spread"] as const) {
      const shown = setup({ behavior });
      const part = shown.frame.querySelector(".rs-rb-crest") as Element;
      expect(appliedMotion(part, shown.css)).toBeUndefined();
      expect(part.parentElement?.getAttribute("class")).toBe("rs-rb-trunk");
    }
    const joint = origin(css, ".rs-rb-head");
    const [tip] = points(frame.querySelector(".rs-rb-crest")).slice(-1);
    const far = [
      ...(frame.querySelector(".rs-rb-tip")?.getAttribute("d") ?? "").matchAll(
        /L(\S+) (\S+?)(?=M|$)/g,
      ),
    ].map((m) => Math.hypot(Number(m[1]) - joint[0], Number(m[2]) - joint[1]));
    const base = 45; // the top of the pronotum, where the horn leaves it
    expect(Math.hypot((tip?.[0] ?? 0) - 64, (tip?.[1] ?? 0) - base)).toBeLessThan(
      Math.max(...far) / 2,
    );
  });

  it("FR-004: six legs, each foot on the bark, two claws on each foot of the near side", () => {
    const { frame } = setup();
    expect(own(frame, ".rs-rb-tib")).toHaveLength(6);
    expect(own(frame, ".rs-rb-fem")).toHaveLength(6);
    const bark = Number(frame.querySelector("rect.rs-rb-bark")?.getAttribute("y"));
    for (const shin of frame.querySelectorAll(".rs-rb-tib")) {
      expect(points(shin)[0]?.[1]).toBeGreaterThan(bark - 1);
    }
    const near = own(frame, ".rs-rb-tar").at(1)?.getAttribute("d") ?? "";
    expect(near.match(/M[^M]*l[^M]*M[^M]*l/g)).toHaveLength(3);
  });

  it("FR-005: no foot slides, and every leg stays joined to the body, in all behaviors", () => {
    const pairs = {
      "horn-pry": ["lean", "leg"],
      "sap-feed": ["press", "bend"],
      "wing-spread": ["rise", "brace"],
    } as const;
    for (const [behavior, [body, leg]] of Object.entries(pairs)) {
      const { frame, css } = setup({ behavior: behavior as keyof typeof pairs });
      for (const foot of frame.querySelectorAll(".rs-rb-tar")) {
        if (foot.closest(".rs-rb-j,.rs-rb-head")) continue; // teeth of the shin, antenna
        for (let e: Element | null = foot; e && e !== frame; e = e.parentElement) {
          expect(appliedMotion(e, css)).toBeUndefined();
        }
      }
      for (const part of frame.querySelectorAll(".rs-rb-trunk")) {
        expect(appliedMotion(part, css)?.name).toBe(`rs-rb-${body}`);
      }
      for (const part of frame.querySelectorAll(".rs-rb-j")) {
        expect(appliedMotion(part, css)?.name).toBe(`rs-rb-${leg}`);
      }
      const trunk = timeline(css, `rs-rb-${body}`);
      for (const id of LEGS) {
        const shin = timeline(css, `rs-rb-${leg}`, angles(css, `.rs-rb-${id}t`));
        const thigh = timeline(css, `rs-rb-${leg}`, angles(css, `.rs-rb-${id}f`));
        expect(shin.map((s) => s.at)).toEqual(trunk.map((s) => s.at));
        trunk.forEach((to, i) => {
          const from = trunk[i - 1] ?? to;
          const mix = (a = 0, b = 0, k = 0) => a + (b - a) * k;
          for (const k of [0, 0.25, 0.5, 0.75, 1]) {
            const between = {
              ...to,
              x: mix(from.x, to.x, k),
              y: mix(from.y, to.y, k),
              turn: mix(from.turn, to.turn, k),
            };
            const off = gap(
              frame,
              css,
              id,
              between,
              mix(shin[i - 1]?.turn ?? shin[i]?.turn, shin[i]?.turn, k),
              mix(thigh[i - 1]?.turn ?? thigh[i]?.turn, thigh[i]?.turn, k),
            );
            expect(off, `${behavior} ${id} at ${to.at}`).toBeLessThan(1.6); // half the width of a thigh
          }
        });
      }
    }
  });

  it("FR-006: the horn dips slowly to the bark, is pushed forward, swings up fast, holds, and sinks", () => {
    const { frame, css } = setup();
    const head = timeline(css, "rs-rb-pry");
    const body = timeline(css, "rs-rb-lean");
    const low = Math.max(...head.map((s) => s.turn));
    const high = Math.min(...head.map((s) => s.turn));
    const dip = head.filter((s) => s.turn === low);
    const top = head.find((s) => s.turn === high);
    const start = head.filter((s) => s.turn === 0 && s.at < (dip[0]?.at ?? 0)).at(-1);
    const rest = head.find((s) => s.turn === 0 && s.at > (top?.at ?? 1));
    expect(dip).toHaveLength(2);
    expect(low - high).toBeGreaterThanOrEqual(40);
    const down = (dip[0]?.at ?? 0) - (start?.at ?? 0);
    const up = (top?.at ?? 0) - (dip[1]?.at ?? 0);
    expect(up * 3.2).toBeLessThanOrEqual(0.4);
    expect(down).toBeGreaterThan(up * 1.5);
    expect(
      (rest?.at ?? 0) - (head.find((s) => s.at > (top?.at ?? 0) + 0.1)?.at ?? 1),
    ).toBeGreaterThan(up * 2);
    // While it is down, the lowest tip lies on the bark (not in it, not above it) and slides forward.
    const bark = Number(frame.querySelector("rect.rs-rb-bark")?.getAttribute("y"));
    const tips = [
      ...(frame.querySelector(".rs-rb-tip")?.getAttribute("d") ?? "").matchAll(
        /L(\S+) (\S+?)(?=M|$)/g,
      ),
    ].map((m): Point => [Number(m[1]), Number(m[2])]);
    const placed = dip.map(({ at }) => {
      const to = body.find((s) => s.at === at) as Pose;
      return tips
        .map((tip) =>
          turned(
            turned(tip, origin(css, ".rs-rb-head"), low),
            origin(css, ".rs-rb-trunk"),
            to.turn,
          ),
        )
        .map(([x, y]): Point => [x + to.x, y + to.y])
        .sort((a, b) => b[1] - a[1])[0] as Point;
    });
    for (const [, y] of placed) expect(Math.abs(y + 1.6 - bark)).toBeLessThan(1);
    expect((placed[1]?.[0] ?? 0) - (placed[0]?.[0] ?? 0)).toBeGreaterThan(2);
    // The front of the body rises with the horn.
    expect(body.find((s) => s.at === top?.at)?.turn).toBeLessThan(-4);
  });

  it("FR-007: while it feeds, the head stays down at the wound and the brush works in the sap", () => {
    const { frame, css } = setup({ behavior: "sap-feed" });
    expect(rule(css, ".rs-rb-wound")).toBe("opacity:0");
    expect(rule(css, ".rs-rb-b-sap-feed .rs-rb-wound")).toBe("opacity:1");
    expect(rule(css, ".rs-rb-brush")).toContain("transform:scale(0)");
    const nod = timeline(css, "rs-rb-nod");
    const still = pose(rule(css, ".rs-rb-b-sap-feed .rs-rb-head"));
    expect(still.turn).toBe(nod[0]?.turn);
    expect(Math.min(...nod.map((s) => s.turn))).toBeGreaterThan(3);
    // It nods far enough to be seen at the size of a loader, and the body goes along.
    expect(
      Math.max(...nod.map((s) => s.turn)) - Math.min(...nod.map((s) => s.turn)),
    ).toBeGreaterThanOrEqual(10);
    const press = timeline(css, "rs-rb-press");
    expect(press.map((s) => s.at)).toEqual(nod.map((s) => s.at));
    expect((press[0]?.turn ?? 0) - (press[1]?.turn ?? 0)).toBeGreaterThan(4);
    const lick = timeline(css, "rs-rb-lick");
    expect(lick[0]?.size).toBe(1);
    expect(Math.min(...lick.map((s) => s.size))).toBeGreaterThan(0.2);
    expect(Math.min(...lick.map((s) => s.size))).toBeLessThan(0.6);
    // The brush reaches below the edge of the bark, where the sap is, when it is out.
    const trunk = pose(rule(css, ".rs-rb-b-sap-feed .rs-rb-trunk"));
    const reach = points(frame.querySelector(".rs-rb-brush")).map(
      (p) =>
        turned(
          turned(p, origin(css, ".rs-rb-head"), still.turn),
          origin(css, ".rs-rb-trunk"),
          trunk.turn,
        )[1] + trunk.y,
    );
    expect(Math.max(...reach)).toBeGreaterThan(
      Number(frame.querySelector("rect.rs-rb-bark")?.getAttribute("y")),
    );
    // The brush sweeps to both sides on its way out and back in.
    const sides = lick.map((s) => s.turn);
    expect(Math.max(...sides)).toBeGreaterThan(15);
    expect(Math.min(...sides)).toBeLessThan(-15);
    for (const behavior of ["horn-pry", "wing-spread"] as const) {
      const other = setup({ behavior });
      const brush = other.frame.querySelector(".rs-rb-brush") as Element;
      expect(appliedMotion(brush, other.css)).toBeUndefined();
    }
  });

  it("FR-007: a drop of sap swells at the wound, runs down the trunk, and is gone before it starts anew", () => {
    const { frame, css } = setup({ behavior: "sap-feed" });
    const drop = frame.querySelector(".rs-rb-wound .rs-rb-drop") as Element;
    expect(appliedMotion(drop, css)?.name).toBe("rs-rb-run");
    expect(rule(css, ".rs-rb-drop")).toContain("transform:scale(0)");
    const run = timeline(css, "rs-rb-run");
    const seen = run.filter((s) => s.size > 0);
    expect(run[0]).toMatchObject({ x: 0, size: 0 });
    expect(seen.length).toBeGreaterThanOrEqual(2);
    // Downhill is to the left on the level ground of the artwork. It runs more than a third of the trunk.
    expect((seen[0]?.x ?? 0) - (seen.at(-1)?.x ?? 0)).toBeGreaterThan(32);
    expect(run.filter((s) => s.at > (seen.at(-1)?.at ?? 1)).every((s) => s.size === 0)).toBe(true);
    // It stays on the bark all the way: between the surface and the lower edge, short of the rounded end.
    const bark = frame.querySelector("rect.rs-rb-bark") as Element;
    const [x, y, height] = ["x", "y", "height"].map((name) => Number(bark.getAttribute(name)));
    const [dx, dy] = origin(css, ".rs-rb-drop");
    for (const s of run) {
      expect(dx + s.x - 3).toBeGreaterThan(x ?? NaN);
      expect(dy + s.y - 2.3).toBeGreaterThan(y ?? NaN);
      expect(dy + s.y + 2.3).toBeLessThan((y ?? NaN) + (height ?? NaN));
    }
  });

  it("FR-008: the cases rise first, the wings unfold; the cases close first, the wings are tucked in slowly", () => {
    const { frame, css } = setup({ behavior: "wing-spread" });
    const near = timeline(css, "rs-rb-case");
    const wing = timeline(css, "rs-rb-fan");
    const fold = timeline(css, "rs-rb-unfold");
    const max = Math.max(...near.map((s) => s.turn));
    expect(max).toBeGreaterThanOrEqual(90);
    const up = near.filter((s) => s.turn === max).map((s) => s.at);
    const closed = near.filter((s) => s.turn === 0).map((s) => s.at);
    const leaves = closed.filter((at) => at < (up[0] ?? 0)).at(-1) ?? 0;
    const shut = closed.find((at) => at > (up[1] ?? 1)) ?? 0;
    // Opening: the case starts, then the wing leaves the back, and its tip unfolds last.
    const lifts = wing.filter((s) => s.turn === 0 && s.at < (up[0] ?? 0)).at(-1)?.at ?? 0;
    const flat = fold.filter((s) => s.turn === 0 && s.x === 0).map((s) => s.at);
    expect(leaves).toBeLessThan(lifts);
    expect(flat[0]).toBeGreaterThan(up[0] ?? 1);
    // The wing fans while the case is up, never faster than once in 0.6 s, and lies down before it closes.
    const fans = wing.filter((s) => s.at >= (up[0] ?? 0) && s.at <= (up[1] ?? 0));
    expect(fans.length).toBeGreaterThanOrEqual(4);
    fans
      .slice(1)
      .forEach((s, i) => expect((s.at - (fans[i]?.at ?? 0)) * 5).toBeGreaterThanOrEqual(0.3));
    expect(Math.min(...fans.map((s) => s.turn))).toBeGreaterThan(30);
    const down = wing.find((s) => s.turn === 0 && s.at > (up[1] ?? 1))?.at ?? 1;
    expect(down).toBeLessThan(shut);
    // Closing: the tip is still out when the case is shut, and is drawn in while the abdomen pumps.
    const drawn = fold.filter((s) => s.turn === 0 && s.at > shut);
    expect(drawn[0]?.x).toBe(0);
    drawn.slice(1).forEach((s, i) => expect(s.x).toBeGreaterThan(drawn[i]?.x ?? 0));
    const tucked = drawn.at(-1)?.at ?? 0;
    expect(tucked - (drawn[0]?.at ?? 0)).toBeGreaterThan(2 * ((up[0] ?? 0) - leaves));
    const pumps = timeline(css, "rs-rb-pump")
      .filter((s) => s.turn !== 0)
      .map((s) => s.at);
    expect(pumps).toHaveLength(3);
    for (const at of pumps) {
      expect(at).toBeGreaterThan(shut);
      expect(at).toBeLessThan(tucked);
    }
    // At rest nothing of the wing shows, and the wing disappears only when it is tucked in.
    expect(rule(css, ".rs-rb-w1,.rs-rb-w2")).toBe("opacity:0");
    expect(wing.filter((s) => s.opacity === 0).every((s) => s.at > tucked)).toBe(true);
    // The veins of the tip show only once it has turned out, and until it is tucked in.
    const veins = timeline(css, "rs-rb-veins");
    const flatAt = flat[0] ?? 0;
    expect(rule(css, ".rs-rb-far")).toBe("opacity:0");
    expect(veins.find((s) => s.opacity === 1)?.at).toBeGreaterThanOrEqual(flatAt);
    const folded = fold.filter((s) => s.turn !== 0 && s.at < flatAt).at(-1)?.at ?? 0;
    const hidden = veins.filter((s) => s.opacity === 0 && s.at < flatAt).at(-1)?.at ?? 0;
    expect(hidden).toBeGreaterThanOrEqual((folded + flatAt) / 2);
    // The near case covers the near wing, and the near wing the abdomen.
    const order = [".rs-rb-e2", ".rs-rb-w2", ".rs-rb-abd", ".rs-rb-w1", ".rs-rb-e1"].map(
      (part) => own(frame, part)[0] as Element,
    );
    order.slice(1).forEach((part, i) => {
      expect(
        order[i]!.compareDocumentPosition(part) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    });
  });

  it("FR-005, FR-006: every motion ends where it began", () => {
    for (const behavior of ["horn-pry", "sap-feed", "wing-spread"] as const) {
      const { css } = setup({ behavior });
      const used = [...css.matchAll(new RegExp(`b-${behavior} [^{]*\\{animation:([\\w-]+)`, "g"))];
      expect(used.length).toBeGreaterThan(2);
      for (const [, name = ""] of used) {
        const steps = [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)];
        const at = (time: string) => steps.find((s) => s[1]?.split(",").includes(time))?.[2];
        expect(at("0%")).toBeDefined();
        const [first, last] = [at("0%") ?? "", at("100%") ?? ""].map((v) =>
          v.replace(/;opacity.*/, ""),
        );
        expect(first, name).toBe(last);
      }
    }
  });

  it("FR-009: the parts of the plan and nothing else: no rival, no eyelid, one eye", () => {
    const { frame } = setup();
    expect(frame.querySelectorAll(".rs-rb-eye")).toHaveLength(1);
    expect(own(frame, ".rs-rb-head")).toHaveLength(1);
    expect(own(frame, ".rs-rb-e1,.rs-rb-e2")).toHaveLength(2);
    expect(frame.querySelectorAll(".rs-rb-w1,.rs-rb-w2")).toHaveLength(2);
    expect(frame.querySelectorAll("circle")).toHaveLength(2); // the eye and its glint
  });

  it("FR-014: a rim behind the whole animal follows every part and stands out on a dark page", () => {
    for (const behavior of ["horn-pry", "sap-feed", "wing-spread"] as const) {
      const { frame, css } = setup({ behavior });
      const rim = frame.querySelector(".rs-rb-edge") as Element;
      expect(rule(css, ".rs-rb-edge")).toMatch(/--rs-horn:var\(--rs-edge\).*--rs-rb-r:1(\.\d+)?px/);
      // Every shape of the outline is in the rim too, moved by the same motions
      const motions = (shape: Element) => {
        const names: string[] = [];
        for (let e: Element | null = shape; e && e !== frame; e = e.parentElement) {
          const name = appliedMotion(e, css)?.name;
          if (name) names.push(name);
        }
        return names;
      };
      const key = (e: Element) => `${e.getAttribute("d")} ${motions(e).join(" ")}`;
      const copies = [...rim.querySelectorAll("path")].map(key);
      const shapes = own(
        frame,
        ".rs-rb-j path,.rs-rb-head .rs-rb-dark,.rs-rb-arm,.rs-rb-tip,.rs-rb-crest,.rs-rb-e1 .rs-rb-body path,.rs-rb-abd .rs-rb-dark",
      );
      expect(shapes.length).toBeGreaterThan(15);
      for (const shape of shapes) expect(copies).toContain(key(shape));
      const body = own(frame, ".rs-rb-trunk")[0] as Element;
      expect(rim.compareDocumentPosition(body) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }
    for (const morph of ["normal", "red", "black"] as const) {
      const edge = setup({ morph }).frame.style.getPropertyValue("--rs-edge");
      expect(contrast(edge, "#0d1117"), morph).toBeGreaterThanOrEqual(3);
      expect(contrast(edge, "#ffffff"), morph).toBeGreaterThanOrEqual(3);
    }
  });

  it("FR-010, FR-011: mono cuts out the seam, the eye and the sap; the morphs differ in lightness", () => {
    const token = (props: Parameters<typeof setup>[0], name: string) =>
      setup(props).frame.style.getPropertyValue(`--rs-${name}`);
    const ink = token({ variant: "mono" }, "body");
    for (const name of ["horn", "edge", "bark", "wing", "brush", "shine"]) {
      expect(token({ variant: "mono" }, name)).toBe(ink);
    }
    for (const name of ["line", "sap"]) expect(token({ variant: "mono" }, name)).not.toBe(ink);
    for (const morph of ["normal", "red", "black"] as const) {
      // Dark, but none so dark that it is lost on the dark background (#0d1117)
      expect(lightness(token({ morph }, "horn"))).toBeGreaterThan(lightness("#0d1117") + 90);
      expect(lightness(token({ morph }, "horn"))).toBeLessThan(lightness(token({ morph }, "body")));
    }
    expect(lightness(token({ morph: "black" }, "body"))).toBeLessThan(lightness(token({}, "body")));
  });
});
