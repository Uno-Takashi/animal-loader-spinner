import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  ALDABRA_GIANT_TORTOISE_INFO,
  AldabraGiantTortoiseSpinner,
} from "../../src/spinners/AldabraGiantTortoise";
import type { AldabraGiantTortoiseBehavior } from "../../src/spinners/AldabraGiantTortoise";
import { expectSpinnerConventions, keyframes, speciesCss } from "./helpers";

// The requirements in specs/027-aldabra-giant-tortoise/spec.md that can be verified from the
// structure. The look (outline, colors, impression of the motion) is verified with the stills
// captured from the Showcase story.

function setup(props: Parameters<typeof AldabraGiantTortoiseSpinner>[0] = {}) {
  render(<AldabraGiantTortoiseSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, svg: frame.querySelector("svg"), css: speciesCss(frame) };
}

/** The list of % stops in a keyframes body that carry the declaration (`0%,6%{…}` → [0, 6]). */
function stops(body: string, declaration: string): number[] {
  const escaped = declaration.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const found = new RegExp(`([\\d.%,]+)\\{${escaped}\\}`).exec(body)?.[1] ?? "";
  return found
    .split(",")
    .filter(Boolean)
    .map((v) => Number.parseFloat(v));
}

/** When a leg lands while walking (a phase, with one cycle as 1). 0 without a (negative) delay. */
function footfall(css: string, leg: string, cycle: number): number {
  const delay = new RegExp(
    `\\.rs-ag-b-walk \\.rs-ag-${leg}\\{animation-delay:calc\\(-([\\d.]+)s`,
  ).exec(css)?.[1];
  return delay === undefined ? 0 : Math.round((1 - Number(delay) / cycle) * 100) / 100;
}

/** The numbers in a path's `d`, in order. */
function numbers(d: string | null | undefined): number[] {
  return (d?.match(/-?\d*\.?\d+/g) ?? []).map(Number);
}

describe("Aldabra giant tortoise", () => {
  it("the species id is aldabra-giant-tortoise and the spec is 027", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("aldabra-giant-tortoise");
    expect(ALDABRA_GIANT_TORTOISE_INFO.id).toBe("aldabra-giant-tortoise");
    expect(ALDABRA_GIANT_TORTOISE_INFO.spec).toBe("027-aldabra-giant-tortoise");
  });

  it("follows the conventions shared by all species (cycles: walk 4 seconds, neck stretch 6 seconds, withdraw 6 seconds)", () => {
    expectSpinnerConventions(setup().css, "ag", ALDABRA_GIANT_TORTOISE_INFO);
    expect(ALDABRA_GIANT_TORTOISE_INFO.behaviors.map((b) => b.cycleSeconds)).toEqual([4, 6, 6]);
  });

  it('the default behavior is "Walk with the shell held high" and the default morph is "Normal"', () => {
    const { frame, svg } = setup();
    expect(frame.getAttribute("data-behavior")).toBe("walk");
    expect(frame.getAttribute("data-morph")).toBe("normal");
    expect(svg?.classList.contains("rs-ag-b-walk")).toBe(true);
    expect(svg?.classList.contains("rs-ag-m-normal")).toBe(true);
  });

  it.each(ALDABRA_GIANT_TORTOISE_INFO.behaviors.map((b) => [b.id] as const))(
    "behavior %s can be selected",
    (behavior: AldabraGiantTortoiseBehavior) => {
      const { frame, svg } = setup({ behavior });
      expect(frame.getAttribute("data-behavior")).toBe(behavior);
      expect(svg?.classList.contains(`rs-ag-b-${behavior}`)).toBe(true);
    },
  );

  it("falls back to the default when an unknown behavior or morph arrives at runtime", () => {
    const { frame } = setup({ behavior: "swim" as never, morph: "albino" as never });
    expect(frame.getAttribute("data-behavior")).toBe("walk");
    expect(frame.getAttribute("data-morph")).toBe("normal");
  });

  describe("Behavior: Walk with the shell held high", () => {
    it("FR-006: the legs land in the order left hind → left fore → right hind → right fore, and the two of each diagonal pair land almost together", () => {
      const { frame, css } = setup();
      expect(frame.querySelectorAll(".rs-ag-leg").length).toBe(4);
      expect(css).toContain(".rs-ag-b-walk .rs-ag-leg{animation:rs-ag-step calc(4s / ");
      // The near side is the animal's right side (it faces right): nf = right fore, nh = right
      // hind, ff = left fore, fh = left hind
      const phase = {
        ff: footfall(css, "ff", 4),
        nh: footfall(css, "nh", 4),
        nf: footfall(css, "nf", 4),
        fh: footfall(css, "fh", 4),
      };
      expect(phase).toEqual({ ff: 0, nh: 0.1, nf: 0.5, fh: 0.6 });
      // Lateral sequence (after a hind leg, the fore leg on the same side lands): left hind 0.6 →
      // left fore 1.0 (= 0) → right hind 0.1 → right fore 0.5
      const order = (["fh", "ff", "nh", "nf"] as const).map((k) => (phase[k] + 0.4) % 1);
      expect([...order].sort((a, b) => a - b)).toEqual(order);
      // The two legs of each diagonal pair differ by less than a quarter of the cycle
      expect(phase.nh - phase.ff).toBeLessThan(0.25);
      expect(phase.fh - phase.nf).toBeLessThan(0.25);
      // Left and right are half a cycle apart
      expect(phase.nf - phase.ff).toBe(0.5);
    });

    it("FR-006: a leg is on the ground (pushing back) for longer than it is in the air, and it is lifted only while it returns forward", () => {
      const step = keyframes(setup().css, "rs-ag-step");
      expect(stops(step, "transform:translateY(0) rotate(-13deg)")).toEqual([0, 100]);
      const [back = 0] = stops(step, "transform:translateY(0) rotate(13deg)");
      expect(back).toBeGreaterThan(50);
      expect(back).toBeLessThan(100);
      const [lifted = 0] = stops(step, "transform:translateY(-3px) rotate(0deg)");
      expect(lifted).toBeGreaterThan(back);
      // The only vertical movement is that lift (the leg is never pulled up into the shell)
      expect(step.match(/translateY\([^)]*\)/g)).toEqual([
        "translateY(0)",
        "translateY(0)",
        "translateY(-3px)",
      ]);
    });

    it("FR-007: the head is not withdrawn and the neck is not raised", () => {
      const { css } = setup();
      expect(css).not.toMatch(/\.rs-ag-b-walk [^{]*\.rs-ag-(neck|line|reach|head)\{/);
      expect(css).not.toMatch(/\.rs-ag-b-walk [^{]*\{animation:rs-ag-(?!step |rock )/);
    });
  });

  describe("Behavior: Stretch the neck up", () => {
    it("FR-008: the neck rises, extends fully, reaches a little further twice, and lowers", () => {
      const { frame, css } = setup({ behavior: "neck-stretch" });
      expect(frame.querySelectorAll(".rs-ag-neck").length).toBe(1);
      expect(frame.querySelectorAll(".rs-ag-neck .rs-ag-line").length).toBe(1);
      expect(frame.querySelectorAll(".rs-ag-neck .rs-ag-reach .rs-ag-head").length).toBe(1);
      expect(css).toContain(".rs-ag-b-neck-stretch .rs-ag-neck{animation:rs-ag-raise ");
      expect(css).toContain(".rs-ag-b-neck-stretch .rs-ag-line{animation:rs-ag-extend ");
      expect(css).toContain(".rs-ag-b-neck-stretch .rs-ag-reach{animation:rs-ag-slide ");

      const raise = keyframes(css, "rs-ag-raise");
      const extend = keyframes(css, "rs-ag-extend");
      const slide = keyframes(css, "rs-ag-slide");
      // Held forward at both ends of the cycle, raised in between (a negative angle is upward)
      expect(stops(raise, "transform:rotate(0deg)")).toEqual([0, 8, 94, 100]);
      expect(stops(raise, "transform:rotate(-35deg)")).toEqual([38, 74]);
      // The neck is longest while it is raised, with two further reaches during the hold
      expect(stops(extend, "transform:scaleX(1)")).toEqual([0, 8, 94, 100]);
      expect(stops(extend, "transform:scaleX(2.1)")).toEqual([38, 56, 74]);
      expect(stops(extend, "transform:scaleX(2.25)")).toEqual([47, 65]);
      // The head stays on the end of the neck: it slides by what the 16-long neck line gains
      expect(stops(slide, "transform:translateX(0)")).toEqual([0, 8, 94, 100]);
      expect(stops(slide, "transform:translateX(17.6px)")).toEqual([38, 56, 74]);
      expect(stops(slide, "transform:translateX(20px)")).toEqual([47, 65]);
      expect(16 * (2.1 - 1)).toBeCloseTo(17.6);
      expect(16 * (2.25 - 1)).toBeCloseTo(20);
    });

    it("FR-008: at full stretch the head is at least as high as the top of the shell", () => {
      const { frame } = setup({ behavior: "neck-stretch" });
      // The neck starts at the front opening (72.5, 58.5), 30° above the horizontal, and is
      // raised by another 35°. Its end (the back of the head) is 16 × 2.25 away
      const inner = frame.querySelector(".rs-ag-neck > g")?.getAttribute("transform");
      expect(inner).toBe("translate(72.5 58.5) rotate(-30)");
      const jointY = 58.5 - 16 * 2.25 * Math.sin(((30 + 35) * Math.PI) / 180);
      // The head rises about 6 above its joint with the neck
      const headTop = jointY - 6;
      // The shell path starts M rear C … C … top: the eighth number is the y of the top of the dome
      const shellTop = numbers(frame.querySelector(".rs-ag-shell")?.getAttribute("d"))[7];
      expect(shellTop).toBe(21);
      expect(headTop).toBeLessThanOrEqual(21);
      // … and stays inside the frame
      expect(headTop).toBeGreaterThan(5);
    });

    it("FR-008: the legs and the shell do not move, and nothing is pulled in", () => {
      const { css } = setup({ behavior: "neck-stretch" });
      expect(css).not.toMatch(/\.rs-ag-b-neck-stretch [^{]*\.rs-ag-(leg|body|nf|nh|ff|fh)\{/);
      expect(css).not.toMatch(
        /\.rs-ag-b-neck-stretch [^{]*\{animation:rs-ag-(step|rock|duck|shrink|pull|level) /,
      );
    });
  });

  describe("Behavior: Withdraw the head", () => {
    it("FR-009: the head goes in, stays hidden, comes out partway and pauses, then comes fully out", () => {
      const { css } = setup({ behavior: "withdraw" });
      expect(css).toContain(".rs-ag-b-withdraw .rs-ag-reach{animation:rs-ag-pull ");
      expect(css).toContain(".rs-ag-b-withdraw .rs-ag-line{animation:rs-ag-shrink ");
      const pull = keyframes(css, "rs-ag-pull");
      expect(stops(pull, "transform:translateX(0)")).toEqual([0, 6, 72, 100]);
      expect(stops(pull, "transform:translateX(-30px)")).toEqual([11, 24]);
      expect(stops(pull, "transform:translateX(-17px)")).toEqual([40, 52]);
      // Fully in: the head (which ends 26.5 from the front opening) is pulled back past the
      // opening, and the neck line has shrunk to nothing
      expect(30).toBeGreaterThan(26.5);
      expect(stops(keyframes(css, "rs-ag-shrink"), "transform:scaleX(0)")).toEqual([11, 52]);
    });

    it("FR-009: going in takes a quarter or less of the time it takes to come out", () => {
      const pull = keyframes(setup({ behavior: "withdraw" }).css, "rs-ag-pull");
      const [, startIn = Number.NaN, allOut = Number.NaN] = stops(pull, "transform:translateX(0)");
      const [allIn = Number.NaN, startOut = Number.NaN] = stops(
        pull,
        "transform:translateX(-30px)",
      );
      expect((allIn - startIn) * 4).toBeLessThanOrEqual(allOut - startOut);
    });

    it("FR-009: the head moves straight along the neck, which lies level with the front opening while the head is inside", () => {
      const { css } = setup({ behavior: "withdraw" });
      // The head only slides along the neck's own axis (no sideways or vertical component)
      expect(keyframes(css, "rs-ag-pull")).not.toMatch(/translateY|translate\(|rotate|skew|scale/);
      // The neck drops from 30° above the horizontal to level (+30°) before the head goes under
      // the shell, and rises again only after the head is out; the head is kept level (−30°)
      const duck = keyframes(css, "rs-ag-duck");
      const level = keyframes(css, "rs-ag-level");
      expect(stops(duck, "transform:rotate(0deg)")).toEqual([0, 6, 72, 100]);
      expect(stops(duck, "transform:rotate(30deg)")).toEqual([8.5, 52]);
      expect(stops(level, "transform:rotate(0deg)")).toEqual([0, 6, 72, 100]);
      expect(stops(level, "transform:rotate(-30deg)")).toEqual([8.5, 52]);
    });

    it("the time fully hidden is a small part of the cycle (15 % or less)", () => {
      const [from = 0, to = 100] = stops(
        keyframes(setup({ behavior: "withdraw" }).css, "rs-ag-pull"),
        "transform:translateX(-30px)",
      );
      expect(to - from).toBeLessThanOrEqual(15);
    });

    it("FR-009: the legs and the shell do not move, and the neck is not raised", () => {
      const { css } = setup({ behavior: "withdraw" });
      expect(css).not.toMatch(/\.rs-ag-b-withdraw [^{]*\.rs-ag-(leg|body|nf|nh|ff|fh)\{/);
      expect(css).not.toMatch(
        /\.rs-ag-b-withdraw [^{]*\{animation:rs-ag-(step|rock|raise|extend|slide|tilt) /,
      );
    });
  });

  describe("Morphology", () => {
    it("FR-002: the shell is plain: one filled shape, with only seams on it (11 marginal, 4 costal and 5 vertebral scutes)", () => {
      const { frame, css } = setup();
      const shell = frame.querySelector(".rs-ag-shell");
      const onShell = [...(shell?.parentElement?.children ?? [])];
      expect(onShell[0]).toBe(shell);
      // Everything else on the shell is an unfilled line
      expect(css).toMatch(/\.rs-ag-seam\{fill:none;/);
      for (const el of onShell.slice(1)) expect(el.classList.contains("rs-ag-seam")).toBe(true);
      const seams = (name: string) =>
        (frame.querySelector(`.rs-ag-${name}`)?.getAttribute("d")?.match(/M/g) ?? []).length;
      // n seams divide a row into n + 1 scutes
      expect(seams("marginal")).toBe(10);
      expect(seams("costal")).toBe(3);
      expect(seams("vertebral")).toBe(4);
      // No markings: no circle, ellipse or other filled shape on the shell
      expect(shell?.parentElement?.querySelectorAll("circle,ellipse,rect").length).toBe(0);
      expect(frame.querySelectorAll(".rs-ag-shell").length).toBe(1);
    });

    it("FR-003: the shell is a dome whose top is in the middle, and the front rim is not raised into a saddle", () => {
      const d = setup().frame.querySelector(".rs-ag-shell")?.getAttribute("d") ?? "";
      // M rear C … top C … front-rim L plastron-front H plastron-rear Q … rear Z
      expect(d).toMatch(/^M7 59C[\d. ]+ 40 21C[\d. ]+ 74\.5 52\.5L66 66H19Q[\d. ]+ 7 59Z$/);
      const rear = { x: 7, y: 59 };
      const top = { x: 40, y: 21 };
      const front = { x: 74.5, y: 52.5 };
      // The top is near the middle of the shell's length
      expect(top.x).toBeGreaterThan(rear.x + (front.x - rear.x) * 0.4);
      expect(top.x).toBeLessThan(rear.x + (front.x - rear.x) * 0.6);
      // The front rim ends low: much nearer to the rear rim's height than to the top
      expect(front.y - top.y).toBeGreaterThan((rear.y - top.y) * 0.75);
    });

    it("FR-004: each leg is a thick vertical column with short toenails, and the shell is carried clear of the ground", () => {
      const { frame, css } = setup();
      const legs = [...frame.querySelectorAll(".rs-ag-leg")];
      expect(legs.map((l) => l.getAttribute("class"))).toEqual([
        "rs-ag-leg rs-ag-fh",
        "rs-ag-leg rs-ag-ff",
        "rs-ag-leg rs-ag-nh",
        "rs-ag-leg rs-ag-nf",
      ]);
      const plastron = 66;
      for (const leg of legs) {
        const near = /rs-ag-n[fh]/.test(leg.getAttribute("class") ?? "");
        // Inside a leg there are only the column (with its edge on the near side) and the
        // toenails (no webbing, no thigh spurs)
        expect([...leg.children].map((c) => c.getAttribute("class"))).toEqual(
          near ? ["rs-ag-gap", "rs-ag-skin", "rs-ag-nail"] : ["rs-ag-far", "rs-ag-nail"],
        );
        const column = leg.querySelector(near ? ".rs-ag-skin" : ".rs-ag-far");
        const width = Number(column?.getAttribute("width"));
        const foot = Number(column?.getAttribute("y")) + Number(column?.getAttribute("height"));
        // Thick: a tenth of the frame. Vertical: an upright rectangle with no transform
        expect(width).toBe(10);
        expect(column?.hasAttribute("transform")).toBe(false);
        // The underside of the shell is well above the feet (more than the leg is wide)
        expect(foot).toBe(84);
        expect(foot - plastron).toBeGreaterThan(width);
        // 3 toenails: short unfilled lines at the bottom of the foot
        const nails = [
          ...(leg.querySelector(".rs-ag-nail")?.getAttribute("d") ?? "").matchAll(
            /M[\d.-]+ (-[\d.]+)V(-[\d.]+)/g,
          ),
        ];
        expect(nails.length).toBe(3);
        for (const [, from, to] of nails) {
          expect(Math.abs(Number(to) - Number(from))).toBeLessThan(2);
        }
      }
      expect(css).toMatch(/\.rs-ag-nail\{fill:none;/);
    });

    it("FR-005: the neck is long (it reaches forward of the shell by more than a quarter of the shell's length) and the head is small", () => {
      const { frame } = setup();
      const [from = 0, , to = 0] = numbers(frame.querySelector(".rs-ag-line")?.getAttribute("d"));
      expect([from, to]).toEqual([-3, 16]);
      const shellLength = 74.5 - 7;
      const head = numbers(
        frame.querySelector(".rs-ag-head path.rs-ag-skin")?.getAttribute("d"),
      ).filter((_, i) => i % 2 === 0);
      const headLength = Math.max(...head) - Math.min(...head);
      // Along the neck (30° above the horizontal) from the front opening at x 72.5, then the head
      const reach = 72.5 + 16 * Math.cos(Math.PI / 6) + Math.max(...head) - 74.5;
      expect(reach).toBeGreaterThan(shellLength / 4);
      // The head is shorter than the visible neck and a small fraction of the shell
      expect(headLength).toBeLessThan(16);
      expect(headLength).toBeLessThan(shellLength / 4);
    });

    it("FR-010: the shell is drawn on top of the neck, legs and tail, and is not see-through. Its shape does not change", () => {
      const { frame, css } = setup();
      const shell = frame.querySelector(".rs-ag-shell");
      expect(shell).not.toBeNull();
      const under = frame.querySelectorAll(".rs-ag-neck,.rs-ag-leg,path.rs-ag-body");
      expect(under.length).toBe(6);
      for (const part of under) {
        // In document order the shell comes later (= it is drawn on top)
        expect(part.compareDocumentPosition(shell as Element)).toBe(
          Node.DOCUMENT_POSITION_FOLLOWING,
        );
      }
      expect(css).not.toMatch(/opacity/);
      // No rule moves the shell on its own, and the only thing ever scaled is the neck line
      expect(css).not.toMatch(/\.rs-ag-(shell|seam|rim|marginal|costal|vertebral)\{[^}]*animation/);
      const scaled = [...css.matchAll(/@keyframes (rs-ag-[\w-]+)\{(?:[^{}]*\{[^{}]*\})*\}/g)]
        .filter((m) => m[0].includes("scale"))
        .map((m) => m[1]);
      expect(scaled).toEqual(["rs-ag-extend", "rs-ag-shrink"]);
      for (const name of scaled) {
        const users = [...css.matchAll(new RegExp(`([^{}]+)\\{animation:${name} `, "g"))];
        expect(users.length).toBe(1);
        expect(users[0]?.[1]).toMatch(/ \.rs-ag-line$/);
      }
    });

    it("FR-011: nothing but the tortoise is drawn (no tree, branch, bird or ground)", () => {
      const { svg } = setup();
      const classes = new Set(
        [...(svg?.querySelectorAll("[class]") ?? [])].flatMap((el) => [...el.classList]),
      );
      expect([...classes].sort()).toEqual(
        [
          "rs-ag-body",
          "rs-ag-costal",
          "rs-ag-eye",
          "rs-ag-far",
          "rs-ag-ff",
          "rs-ag-fh",
          "rs-ag-gap",
          "rs-ag-head",
          "rs-ag-leg",
          "rs-ag-line",
          "rs-ag-marginal",
          "rs-ag-nail",
          "rs-ag-neck",
          "rs-ag-nf",
          "rs-ag-nh",
          "rs-ag-reach",
          "rs-ag-rim",
          "rs-ag-seam",
          "rs-ag-shell",
          "rs-ag-skin",
          "rs-ag-vertebral",
        ].sort(),
      );
      expect(ALDABRA_GIANT_TORTOISE_INFO.behaviors.map((b) => b.id)).toEqual([
        "walk",
        "neck-stretch",
        "withdraw",
      ]);
    });

    it("FR-016: the artwork without animation stands on four legs with the head out (the pose it stops in under reduced motion)", () => {
      const { css } = setup();
      // Rules without a behavior class have no transform (only transform-origin)
      const base = css
        .split("\n")
        .filter((line) => line.startsWith(".rs-ag-") && !line.startsWith(".rs-ag-b-"));
      expect(base.length).toBeGreaterThan(0);
      for (const rule of base) expect(rule).not.toMatch(/[;{]transform:/);
    });
  });

  describe("Colors and morphs", () => {
    it("FR-012: a plain gray-brown shell with darker seams, gray skin, and darker far legs", () => {
      const { frame } = setup();
      expect(frame.style.getPropertyValue("--rs-shell")).toBe("#7a6e60");
      expect(frame.style.getPropertyValue("--rs-seam")).toBe("#55493f");
      expect(frame.style.getPropertyValue("--rs-skin")).toBe("#8f897f");
      expect(frame.style.getPropertyValue("--rs-far")).toBe("#736d64");
    });

    it("FR-012: in color, the edge of the near legs is whatever color the skin is (it does not show)", () => {
      // The edge has no color of its own: it refers to the skin token, which is set on the same
      // element, so it cannot be left behind in the default gray when the skin is recolored.
      const { frame, css } = setup();
      expect(frame.style.getPropertyValue("--rs-skin")).toBe("#8f897f");
      expect(frame.style.getPropertyValue("--rs-gap")).toBe("var(--rs-skin)");
      // The edge and the leg on top of it are painted with those two tokens, not with a fixed color
      expect(css).toContain(".rs-ag-gap{fill:var(--rs-gap)}");
      expect(css).toContain(".rs-ag-skin{fill:var(--rs-skin)}");
      document.body.innerHTML = "";

      const recolored = setup({ secondaryColor: "#654321" }).frame;
      expect(recolored.style.getPropertyValue("--rs-skin")).toBe("#654321");
      expect(recolored.style.getPropertyValue("--rs-gap")).toBe("var(--rs-skin)");
    });

    it("FR-013: in mono, the shell and the skin are ink, and the seams, the eye and the edge of the near legs are paper", () => {
      const { frame } = setup({ variant: "mono" });
      expect(frame.style.getPropertyValue("--rs-shell")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-skin")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-far")).toBe("var(--rs-ink)");
      expect(frame.style.getPropertyValue("--rs-seam")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
      expect(frame.style.getPropertyValue("--rs-gap")).toBe("var(--rs-paper)");
    });

    it("FR-015: there is only one morph, the wild type", () => {
      expect(ALDABRA_GIANT_TORTOISE_INFO.morphs.map((m) => m.id)).toEqual(["normal"]);
      expect(setup().css).not.toMatch(/\.rs-ag-m-/);
    });

    it("the color prop replaces the shell color, and the secondaryColor prop replaces the skin color", () => {
      const { frame } = setup({ color: "#123456", secondaryColor: "#654321" });
      expect(frame.style.getPropertyValue("--rs-shell")).toBe("#123456");
      expect(frame.style.getPropertyValue("--rs-skin")).toBe("#654321");
      // The far legs keep their own darker gray; the edge of the near legs goes with the skin
      expect(frame.style.getPropertyValue("--rs-far")).toBe("#736d64");
      expect(frame.style.getPropertyValue("--rs-gap")).toBe("var(--rs-skin)");
    });
  });
});
