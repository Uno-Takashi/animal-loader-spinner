import { render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { paletteVars } from "../src/core/palette";
import type { Palette } from "../src/core/types";
import { EggSpinner } from "../src/stories/fixtures/EggSpinner";

// Verifies the common props (specs/001-spinner-core/contracts/public-api.md) with the sample
// artwork (an egg).

function frame(): HTMLElement {
  return screen.getByRole("status");
}

/**
 * The width the component writes for a `size`, read from the server-rendered markup: the string as
 * the component passed it on, before a browser (or jsdom) parses and rewrites it.
 */
function writtenWidth(size: number | string): string | undefined {
  return /[";]width:([^;"]*)/.exec(renderToStaticMarkup(<EggSpinner size={size} />))?.[1];
}

// Every length unit of CSS Values and Units Level 4 except `lh`, and the container query length units
// of CSS Conditional Rules Level 5 (specs/001-spinner-core/data-model.md, "Size strings").
const FONT_UNITS = [
  ...["em", "ex", "ch", "cap", "ic"].flatMap((unit) => [unit, `r${unit}`]),
  "rlh",
];
const VIEWPORT_UNITS = ["vw", "vh", "vi", "vb", "vmin", "vmax"].flatMap((unit) => [
  unit,
  `s${unit}`,
  `l${unit}`,
  `d${unit}`,
]);
const CONTAINER_UNITS = ["cqw", "cqh", "cqi", "cqb", "cqmin", "cqmax"];
const ABSOLUTE_UNITS = ["px", "cm", "mm", "Q", "in", "pt", "pc"];
const LENGTH_UNITS = [...FONT_UNITS, ...VIEWPORT_UNITS, ...CONTAINER_UNITS, ...ABSOLUTE_UNITS, "%"];

describe("US1: Place a spinner with one line", () => {
  it("with no props, an SVG is rendered inside the status element", () => {
    render(<EggSpinner />);
    const el = frame();
    expect(el.tagName).toBe("SPAN");
    expect(el.classList.contains("animal-loader-spinner")).toBe(true);
    expect(el.getAttribute("data-species")).toBe("egg");
    const svg = el.querySelector("svg");
    expect(svg?.getAttribute("viewBox")).toBe("0 0 100 100");
    // The motion CSS is rendered together with the component (no CSS import is needed)
    expect(svg?.querySelector("style")?.textContent).toContain("@keyframes rs-egg-wobble");
  });

  it("renders nothing when loading is false", () => {
    const { container } = render(<EggSpinner loading={false} />);
    expect(container.firstChild).toBeNull();
  });

  it("the default size is a 64px square", () => {
    render(<EggSpinner />);
    expect(frame().style.width).toBe("64px");
    expect(frame().style.height).toBe("64px");
    expect(frame().style.display).toBe("inline-block");
  });

  it.each([
    [32, "32px"],
    [16, "16px"],
    [256, "256px"],
    ["2rem", "2rem"],
    ["48px", "48px"],
    ["100%", "100%"],
    ["calc(1em + 4px)", "calc(1em + 4px)"],
    ["10dvh", "10dvh"],
    ["5cqi", "5cqi"],
    ["2rlh", "2rlh"],
    [".5in", "0.5in"],
  ])("size=%j becomes %s", (size, expected) => {
    render(<EggSpinner size={size} />);
    expect(frame().style.width).toBe(expected);
    expect(frame().style.height).toBe(expected);
  });

  it("a size in any CSS length unit is used as written, in lower and in upper case", () => {
    expect(LENGTH_UNITS).toHaveLength(49);
    for (const unit of LENGTH_UNITS) {
      for (const size of [`10${unit}`, `1.5${unit.toUpperCase()}`]) {
        expect(writtenWidth(size), size).toBe(size);
      }
    }
  });

  it.each([
    ["calc(1em + 4px)"],
    ["CALC(1px + 2px)"],
    ["min(10vw, 4rem)"],
    ["max(1em, 16px)"],
    ["Clamp(1rem, 5vw, 4rem)"],
    ["var(--side)"],
  ])("size=%j (a CSS function) is used as written", (size) => {
    expect(writtenWidth(size)).toBe(size);
  });

  it.each([[-10], [0], [Number.NaN], ["40"], ["big"], ["-3px"], ["0px"], ["0dvh"], ["px"], [""]])(
    "an invalid size=%j falls back to the default size",
    (size) => {
      render(<EggSpinner size={size} />);
      expect(frame().style.width).toBe("64px");
    },
  );

  // The units are an explicit list. A number with any other suffix is not a length: a browser would
  // drop the declaration and leave the frame without a size, so it gets the default instead.
  it.each([["10foo"], ["10xp"], ["10deg"], ["10s"], ["10fr"], ["10rpx"], ["10cq"], ["10svx"]])(
    "size=%j (a suffix that is not a length unit) falls back to the default size",
    (size) => {
      expect(writtenWidth(size)).toBe("64px");
    },
  );

  // `lh` is a CSS length unit, but it is measured against the element's own line height, and the
  // frame's is 0: a size in `lh` would compute to 0 and the spinner would vanish. If the frame's
  // line height ever changes, the second assertion fails and `lh` can be accepted.
  it.each([["4lh"], ["4LH"]])(
    "size=%j falls back to the default size, because the frame's own line height is 0",
    (size) => {
      expect(writtenWidth(size)).toBe("64px");
      render(<EggSpinner size={size} />);
      expect(frame().style.lineHeight).toBe("0");
    },
  );

  it("the speed multiplier is passed to --rs-speed, and defaults to 1", () => {
    const { unmount } = render(<EggSpinner />);
    expect(frame().style.getPropertyValue("--rs-speed")).toBe("1");
    unmount();
    render(<EggSpinner speedMultiplier={2} />);
    expect(frame().style.getPropertyValue("--rs-speed")).toBe("2");
  });

  it.each([[0], [-1], [Number.NaN], [Number.POSITIVE_INFINITY]])(
    "an invalid speedMultiplier=%j falls back to 1x",
    (speed) => {
      render(<EggSpinner speedMultiplier={speed} />);
      expect(frame().style.getPropertyValue("--rs-speed")).toBe("1");
    },
  );

  it("className, style and other attributes are passed to the outer element, and style takes precedence over the defaults", () => {
    render(
      <EggSpinner
        className="mine"
        style={{ width: "10px", margin: "4px" }}
        data-testid="loader"
        id="spin"
      />,
    );
    const el = screen.getByTestId("loader");
    expect(el).toBe(frame());
    expect(el.className).toBe("animal-loader-spinner mine");
    expect(el.id).toBe("spin");
    expect(el.style.width).toBe("10px");
    expect(el.style.height).toBe("64px");
    expect(el.style.margin).toBe("4px");
  });

  it("the same component placed side by side does not mix props between instances", () => {
    render(
      <>
        <EggSpinner data-testid="a" size={20} variant="mono" color="red" speedMultiplier={3} />
        <EggSpinner data-testid="b" />
      </>,
    );
    const a = screen.getByTestId("a");
    const b = screen.getByTestId("b");
    expect(a.style.width).toBe("20px");
    expect(b.style.width).toBe("64px");
    expect(a.getAttribute("data-variant")).toBe("mono");
    expect(b.getAttribute("data-variant")).toBe("color");
    expect(a.style.getPropertyValue("--rs-speed")).toBe("3");
    expect(b.style.getPropertyValue("--rs-speed")).toBe("1");
  });
});

describe("US2: Choose color or mono", () => {
  it("the default is color, and the tokens hold the species' colors", () => {
    render(<EggSpinner />);
    const el = frame();
    expect(el.getAttribute("data-variant")).toBe("color");
    expect(el.style.getPropertyValue("--rs-shell")).toBe("#f3ead7");
    expect(el.style.getPropertyValue("--rs-speck")).toBe("#b89a6a");
    expect(el.style.getPropertyValue("--rs-ink")).toBe("");
  });

  it("in mono, ink is the text color and paper is Canvas (overridable in CSS), and each token points to one of the two", () => {
    render(<EggSpinner variant="mono" />);
    const el = frame();
    expect(el.getAttribute("data-variant")).toBe("mono");
    expect(el.style.getPropertyValue("--rs-ink")).toBe("currentColor");
    expect(el.style.getPropertyValue("--rs-paper")).toBe(
      "var(--animal-loader-spinner-paper, Canvas)",
    );
    expect(el.style.getPropertyValue("--rs-shell")).toBe("var(--rs-ink)");
    expect(el.style.getPropertyValue("--rs-speck")).toBe("var(--rs-paper)");
  });

  it("in mono, color replaces the drawing color and secondaryColor replaces the cut-out color", () => {
    render(<EggSpinner variant="mono" color="#123456" secondaryColor="#abcdef" />);
    const el = frame();
    expect(el.style.getPropertyValue("--rs-ink")).toBe("#123456");
    expect(el.style.getPropertyValue("--rs-paper")).toBe("#abcdef");
    expect(el.style.getPropertyValue("--rs-shell")).toBe("var(--rs-ink)");
  });

  it("in color, color replaces the main token and secondaryColor replaces the second token", () => {
    render(<EggSpinner color="#123456" secondaryColor="#abcdef" />);
    const el = frame();
    expect(el.style.getPropertyValue("--rs-shell")).toBe("#123456");
    expect(el.style.getPropertyValue("--rs-speck")).toBe("#abcdef");
    // The other tokens do not change
    expect(el.style.getPropertyValue("--rs-shade")).toBe("#d9c9a6");
  });

  it.each([
    ["color", { color: "" }],
    ["secondaryColor", { secondaryColor: "" }],
    ["color and secondaryColor", { color: "", secondaryColor: "" }],
  ])("in mono, an empty %s is treated as not passed", (_name, props) => {
    render(<EggSpinner variant="mono" {...props} />);
    const el = frame();
    expect(el.style.getPropertyValue("--rs-ink")).toBe("currentColor");
    expect(el.style.getPropertyValue("--rs-paper")).toBe(
      "var(--animal-loader-spinner-paper, Canvas)",
    );
    // The same holds for the markup written on the server, where an empty value is left out
    const html = renderToStaticMarkup(<EggSpinner variant="mono" {...props} />);
    expect(html).toContain("--rs-ink:currentColor;");
    expect(html).toContain("--rs-paper:var(--animal-loader-spinner-paper, Canvas);");
  });

  it("in mono, an empty color does not hide a non-empty secondaryColor (and the other way round)", () => {
    const { unmount } = render(<EggSpinner variant="mono" color="" secondaryColor="#abcdef" />);
    expect(frame().style.getPropertyValue("--rs-ink")).toBe("currentColor");
    expect(frame().style.getPropertyValue("--rs-paper")).toBe("#abcdef");
    unmount();
    render(<EggSpinner variant="mono" color="#123456" secondaryColor="" />);
    expect(frame().style.getPropertyValue("--rs-ink")).toBe("#123456");
    expect(frame().style.getPropertyValue("--rs-paper")).toBe(
      "var(--animal-loader-spinner-paper, Canvas)",
    );
  });

  it("in color, an empty color or secondaryColor is treated as not passed", () => {
    render(<EggSpinner color="" secondaryColor="" />);
    const el = frame();
    expect(el.style.getPropertyValue("--rs-shell")).toBe("#f3ead7");
    expect(el.style.getPropertyValue("--rs-speck")).toBe("#b89a6a");
  });

  it("falls back to color when an unknown variant arrives at runtime", () => {
    render(<EggSpinner variant={"sepia" as never} />);
    expect(frame().getAttribute("data-variant")).toBe("color");
  });
});

describe("US6: Choose a morph and a behavior", () => {
  it("the default is the first morph and the first behavior", () => {
    render(<EggSpinner />);
    const el = frame();
    expect(el.getAttribute("data-morph")).toBe("cream");
    expect(el.getAttribute("data-behavior")).toBe("wobble");
    const svg = el.querySelector("svg");
    expect(svg?.getAttribute("class")).toBe("rs-svg rs-egg-m-cream rs-egg-b-wobble");
  });

  it("selecting a behavior changes the class on the SVG (the species CSS switches the motion under it)", () => {
    render(<EggSpinner behavior="hop" />);
    const el = frame();
    expect(el.getAttribute("data-behavior")).toBe("hop");
    expect(el.querySelector("svg")?.classList.contains("rs-egg-b-hop")).toBe(true);
    expect(el.querySelector("style")?.textContent).toContain(
      ".rs-egg-b-hop .rs-egg-body{animation:rs-egg-hop ",
    );
  });

  it("selecting a morph layers its color differences on top (only the tokens it lists change)", () => {
    render(<EggSpinner morph="green" />);
    const el = frame();
    expect(el.getAttribute("data-morph")).toBe("green");
    expect(el.style.getPropertyValue("--rs-shell")).toBe("#cfe8d5");
    expect(el.style.getPropertyValue("--rs-speck")).toBe("#2d6a4f");
  });

  it("a morph that removes the pattern does not cut out the specks, even in mono", () => {
    const { unmount } = render(<EggSpinner morph="plain" />);
    // The specks point at the shell token: they are the shell's color whatever it is
    expect(frame().style.getPropertyValue("--rs-speck")).toBe("var(--rs-shell)");
    expect(frame().style.getPropertyValue("--rs-shade")).toBe("#d9c9a6");
    unmount();
    render(<EggSpinner morph="plain" variant="mono" />);
    expect(frame().style.getPropertyValue("--rs-speck")).toBe("var(--rs-ink)");
    expect(frame().style.getPropertyValue("--rs-shell")).toBe("var(--rs-ink)");
  });

  it("the color prop takes precedence over the morph's color", () => {
    render(<EggSpinner morph="green" color="#123456" />);
    expect(frame().style.getPropertyValue("--rs-shell")).toBe("#123456");
    expect(frame().style.getPropertyValue("--rs-speck")).toBe("#2d6a4f");
  });

  it("a morph that removes the pattern keeps it removed when the color prop replaces the body color", () => {
    const { unmount } = render(<EggSpinner morph="plain" color="#123456" />);
    expect(frame().style.getPropertyValue("--rs-shell")).toBe("#123456");
    expect(frame().style.getPropertyValue("--rs-speck")).toBe("var(--rs-shell)");
    unmount();
    // secondaryColor still replaces the pattern token: the consumer asked for that color
    render(<EggSpinner morph="plain" color="#123456" secondaryColor="#654321" />);
    expect(frame().style.getPropertyValue("--rs-shell")).toBe("#123456");
    expect(frame().style.getPropertyValue("--rs-speck")).toBe("#654321");
  });

  it("falls back to the default when an unknown morph or behavior arrives at runtime", () => {
    render(<EggSpinner morph={"purple" as never} behavior={"fly" as never} />);
    const el = frame();
    expect(el.getAttribute("data-morph")).toBe("cream");
    expect(el.getAttribute("data-behavior")).toBe("wobble");
    expect(el.style.getPropertyValue("--rs-shell")).toBe("#f3ead7");
  });
});

describe('US5: Everyone can tell that it is "waiting"', () => {
  it("it is a status element, and the default label is Loading…", () => {
    render(<EggSpinner />);
    // The label exists as visually hidden text inside the status element
    const label = screen.getByText("Loading…");
    expect(frame().contains(label)).toBe(true);
    expect(label.style.position).toBe("absolute");
    expect(label.style.overflow).toBe("hidden");
  });

  it("the label can be specified", () => {
    render(<EggSpinner label="読み込み中" />);
    expect(frame().contains(screen.getByText("読み込み中"))).toBe(true);
    expect(screen.queryByText("Loading…")).toBeNull();
  });

  it("the artwork is hidden from assistive technology and does not take focus", () => {
    render(<EggSpinner />);
    const svg = frame().querySelector("svg");
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
    expect(svg?.getAttribute("focusable")).toBe("false");
  });

  it("consumers can add aria attributes", () => {
    render(<EggSpinner aria-busy="true" aria-describedby="hint" />);
    expect(frame().getAttribute("aria-busy")).toBe("true");
    expect(frame().getAttribute("aria-describedby")).toBe("hint");
  });

  // contracts/public-api.md, "What may be relied on": `role` is the one attribute of the frame a
  // consumer can replace (a spinner inside the consumer's own live region).
  it("a role passed by the consumer replaces status", () => {
    render(<EggSpinner role="presentation" data-testid="loader" />);
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.getByTestId("loader").getAttribute("role")).toBe("presentation");
    // The label is still there for whoever reads the text
    expect(screen.getByTestId("loader").contains(screen.getByText("Loading…"))).toBe(true);
  });

  it("the class and the data attributes that describe what is drawn cannot be replaced", () => {
    render(
      <EggSpinner
        className="mine"
        data-species="x"
        data-variant="y"
        data-morph="z"
        data-behavior="w"
      />,
    );
    const el = frame();
    expect(el.classList.contains("animal-loader-spinner")).toBe(true);
    expect(el.getAttribute("data-species")).toBe("egg");
    expect(el.getAttribute("data-variant")).toBe("color");
    expect(el.getAttribute("data-morph")).toBe("cream");
    expect(el.getAttribute("data-behavior")).toBe("wobble");
  });
});

// The `@ts-expect-error` lines below are the checks on the types: `pnpm run typecheck` fails when one
// of them no longer marks an error. Each test also asserts what happens at runtime, which is the
// reason for the type.
describe("Types: what cannot work is not accepted", () => {
  it("dangerouslySetInnerHTML is left out of the props, because the frame has children and React throws", () => {
    // @ts-expect-error -- not in ReptileSpinnerProps
    const element = <EggSpinner dangerouslySetInnerHTML={{ __html: "x" }} />;
    expect(() => renderToStaticMarkup(element)).toThrow(/dangerouslySetInnerHTML/);
  });

  it("the HTML attribute prefix is left out of the props, because it does not reach the outer element", () => {
    // @ts-expect-error -- not in ReptileSpinnerProps
    render(<EggSpinner prefix="og: https://ogp.me/ns#" />);
    expect(frame().hasAttribute("prefix")).toBe(false);
    expect(frame().querySelector("svg")?.getAttribute("class")).toContain("rs-egg-b-wobble");
  });

  it("a palette that is given the species' morph names has the keys of morphs checked", () => {
    const palette: Palette<"body", "normal" | "albino"> = {
      color: { body: "#111111" },
      mono: { body: "ink" },
      primary: "body",
      secondary: "body",
      morphs: {
        albino: { color: { body: "#eeeeee" } },
        // @ts-expect-error -- not one of the morph names, so it could never be selected
        "not-a-morph": { color: { body: "#222222" } },
      },
    };
    // A palette narrowed this way is still what the frame takes
    expect(paletteVars(palette, "color", undefined, undefined, "albino")).toEqual({
      "--rs-body": "#eeeeee",
    });
    expect(paletteVars(palette, "color", undefined, undefined, "normal")).toEqual({
      "--rs-body": "#111111",
    });
  });
});
