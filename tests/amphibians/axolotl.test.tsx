import { describe, expect, it } from "vitest";
import { AXOLOTL_INFO, AxolotlSpinner } from "../../src/amphibians/axolotl";
import { describeSpinnerContract } from "../contract";
import { keyframes, spinnerSetup } from "../helpers";

// The requirements in specs/032-axolotl/spec.md that can be verified from the structure. The look is
// verified with the videos and stills attached to the PR.

const setup = spinnerSetup(AxolotlSpinner);

/** The keyframes as a list of times (0 to 1) and declarations, in order of time. */
function timeline(css: string, name: string): { at: number; value: string }[] {
  return [...keyframes(css, name).matchAll(/([\d.%,]+)\{([^}]*)\}/g)]
    .flatMap(([, times = "", value = ""]) =>
      times.split(",").map((time) => ({ at: Number.parseFloat(time) / 100, value })),
    )
    .sort((a, b) => a.at - b.at);
}

describe("Axolotl", () => {
  describeSpinnerContract(AxolotlSpinner, AXOLOTL_INFO, {
    spec: "032-axolotl",
    scientificName: "Ambystoma mexicanum",
    behaviors: { "gill-flick": 5, "suction-feed": 3 },
    morphs: ["leucistic", "wild", "golden-albino", "melanoid", "copper"],
    primary: "body",
    secondary: "gill",
  });

  it("FR-001, FR-003, FR-008: the artwork has the parts of the plan and nothing else", () => {
    const { svg } = setup();
    const count: Record<string, number> = {};
    for (const shape of svg?.querySelectorAll("path,ellipse,circle,line,polygon,rect,use") ?? []) {
      const name =
        (shape.getAttribute("class") ?? shape.parentElement?.getAttribute("class")) || "";
      count[name] = (count[name] ?? 0) + 1;
    }
    expect(count).toEqual({
      "rs-ax-stalk": 6,
      "rs-ax-feather": 6,
      "rs-ax-body": 3, // trunk, throat, head
      "rs-ax-limb": 2,
      "rs-ax-toe": 2,
      "rs-ax-fold": 1,
      "rs-ax-spot": 6,
      "rs-ax-eye": 2,
      "rs-ax-lip": 1,
      "rs-ax-mouth": 1,
    });
  });

  it("FR-002: three feathery gills on each side, behind the head and off the crown, spread at rest", () => {
    const { frame, css } = setup();
    const gills = [...frame.querySelectorAll(".rs-ax-gill")];
    expect(gills).toHaveLength(6);
    expect(gills.filter((gill) => gill.closest('[transform^="matrix(-1"]'))).toHaveLength(3);
    const head = [...frame.querySelectorAll(".rs-ax-body")].at(-1) as Element;
    for (const gill of gills) {
      const place = gill.parentElement?.getAttribute("transform") ?? "";
      const [, x, , turn] = /^translate\((\S+) (\S+)\) rotate\((\S+?)\)/.exec(place) ?? [];
      expect(Number(x)).toBeLessThanOrEqual(32); // the joint is at the side of the head
      expect(Number(turn)).toBeLessThan(-10); // and the gill points outward
      expect(gill.compareDocumentPosition(head) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      const feather = gill.querySelector(".rs-ax-feather")?.getAttribute("d") ?? "";
      const left = feather.match(/l-/g)?.length ?? 0;
      expect(left).toBeGreaterThanOrEqual(4);
      expect(feather.match(/l\d/g)).toHaveLength(left);
    }
    expect(css).toMatch(/\.rs-ax-gill\{transform-origin:0px 0px\}/);
  });

  it("FR-003: small eyes far apart that nothing moves or hides, on a head wider than the trunk", () => {
    const { frame, css } = setup();
    const eyes = [...frame.querySelectorAll(".rs-ax-eye")];
    const x = eyes.map((eye) => Number(eye.getAttribute("cx")));
    expect(Math.abs((x[1] ?? 0) - (x[0] ?? 0))).toBeGreaterThanOrEqual(30);
    for (const eye of eyes) expect(Number(eye.getAttribute("r"))).toBeLessThanOrEqual(4);
    expect(Number(frame.querySelector("ellipse.rs-ax-body")?.getAttribute("rx"))).toBeLessThan(28);
    const rules = [...css.matchAll(/([^{}]*rs-ax-eye[^{}]*)\{([^}]*)\}/g)];
    expect(rules).toHaveLength(1);
    expect(rules[0]?.[2]).not.toMatch(/animation|transform|opacity/);
  });

  it("FR-004: each forefoot has four toes", () => {
    const { frame } = setup();
    for (const foot of frame.querySelectorAll(".rs-ax-toe")) {
      expect(foot.getAttribute("d")?.match(/M/g)).toHaveLength(4);
    }
  });

  it("FR-005, FR-006: the gills fold fast and together, spread slowly, and rest between two flicks", () => {
    const { css } = setup();
    const cycle = 5;
    expect(css).not.toContain("animation-delay");
    const REST = "transform:rotate(0deg) scale(1)";
    const [up = [], mid = [], low = []] = ["up", "mid", "low"].map((n) =>
      timeline(css, `rs-ax-${n}`),
    );
    for (const steps of [up, mid, low]) {
      expect(steps.map((s) => s.at)).toEqual(up.map((s) => s.at));
      expect(steps.map((s) => s.value === REST)).toEqual(up.map((s) => s.value === REST));
    }
    const folded = up.flatMap((step, i) => (step.value === REST ? [] : [i]));
    expect(folded).toHaveLength(2);
    const at = (i: number) => (up[i]?.at ?? Number.NaN) * cycle;
    for (const i of folded) {
      expect(at(i) - at(i - 1)).toBeGreaterThanOrEqual(0.2);
      expect(at(i) - at(i - 1)).toBeLessThanOrEqual(0.3);
      expect(at(i + 1) - at(i)).toBeGreaterThan(1);
      const poses = [up, mid, low].map((steps) =>
        /rotate\(([\d.]+)deg\) scale\([\d.]+,([\d.]+)\)/
          .exec(steps[i]?.value ?? "")
          ?.slice(1)
          .map(Number),
      );
      const turns = poses.map((pose) => pose?.[0] ?? 0);
      const lengths = poses.map((pose) => pose?.[1] ?? 0);
      expect(Math.min(...turns)).toBeGreaterThanOrEqual(15); // inward, more upright
      expect(turns[0]).toBeLessThanOrEqual(22); // the top one does not cross the crown
      expect(lengths[0]).toBeGreaterThanOrEqual(0.8);
      expect(lengths[1]).toBeLessThan(lengths[0] ?? 0);
      expect(lengths[2]).toBeLessThan(lengths[1] ?? 0);
      expect(lengths[2]).toBeGreaterThan(0);
    }
    const [first = 0, second = 0] = folded;
    expect(at(second) - at(first)).toBeGreaterThanOrEqual(1.1);
    expect(cycle - at(second) + at(first)).toBeGreaterThanOrEqual(1.1);
    expect(at(second - 1) - at(first + 1)).toBeGreaterThan(0);
  });

  it("FR-007: the mouth opens, the throat is lowest once it has started to close, and rises after it", () => {
    const { frame, css } = setup({ behavior: "suction-feed" });
    expect(css).toMatch(/\.rs-ax-mouth\{[^}]*transform:scaleY\(0\)/);
    const y = (value: string) => Number(/scale\([\d.]+,(-?[\d.]+)\)/.exec(value)?.[1]);
    const mouth = timeline(css, "rs-ax-gape");
    const lip = timeline(css, "rs-ax-part");
    const throat = timeline(css, "rs-ax-drop").map(({ at, value }) => ({
      at,
      down: Number(/translateY\((-?[\d.]+)/.exec(value)?.[1]),
    }));
    const open = mouth.filter((step) => y(step.value) === 1).map((step) => step.at);
    expect(open).toHaveLength(2);
    for (const step of mouth) {
      if (!open.includes(step.at)) expect(y(step.value)).toBe(0);
    }
    // The lip is the smile while the mouth is closed, and its upper edge while it is open.
    expect(lip.map((step) => step.at)).toEqual(mouth.map((step) => step.at));
    for (const step of lip) expect(y(step.value) < 0).toBe(open.includes(step.at));
    const closed = mouth.find((step) => step.at > Math.max(...open))?.at ?? 0;
    const deepest = Math.max(...throat.map((step) => step.down));
    expect(deepest).toBeGreaterThanOrEqual(3);
    const low = throat.filter((step) => step.down === deepest).map((step) => step.at);
    const back = throat.find((step) => step.at > Math.max(...low))?.at ?? 0;
    expect(Math.min(...low)).toBeGreaterThan(Math.max(...open));
    expect(Math.min(...low)).toBeLessThan(closed);
    expect(back).toBeGreaterThan(closed);
    const head = [...frame.querySelectorAll(".rs-ax-body")].at(-1) as Element;
    const opening = frame.querySelector(".rs-ax-mouth") as Element;
    expect(head.compareDocumentPosition(opening) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    for (const rule of css.matchAll(/\.rs-ax-b-suction-feed ([^{]+)\{/g)) {
      expect(rule[1]).toMatch(/mouth|lip|throat/);
    }
  });

  it("FR-009, FR-010: mono cuts out the details, and speckles and a shiny iris only where they belong", () => {
    const token = (props: Parameters<typeof setup>[0], name: string) =>
      setup(props).frame.style.getPropertyValue(`--rs-${name}`);
    const [ink, paper] = [token({ variant: "mono" }, "body"), token({ variant: "mono" }, "eye")];
    expect(ink).not.toBe(paper);
    expect(token({ variant: "mono" }, "gill")).toBe(ink);
    for (const name of ["line", "mouth", "iris"]) {
      expect(token({ variant: "mono" }, name)).toBe(paper);
    }
    for (const morph of ["leucistic", "wild", "golden-albino", "melanoid", "copper"] as const) {
      const speckled = morph === "wild" || morph === "copper";
      expect(token({ morph, variant: "mono" }, "spot")).toBe(speckled ? paper : ink);
      expect(token({ morph }, "spot") === "var(--rs-body)").toBe(!speckled);
      expect(token({ morph }, "iris") === "var(--rs-eye)").toBe(morph === "melanoid");
      // Only an animal without melanin has red eyes.
      const red = Number.parseInt(token({ morph }, "eye").slice(1, 3), 16);
      expect(red > 0x90).toBe(morph === "golden-albino");
    }
  });
});
