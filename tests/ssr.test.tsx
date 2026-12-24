import { act } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LeopardGeckoSpinner } from "../src/index";
import { EggSpinner } from "../src/stories/fixtures/EggSpinner";

// Server rendering (FR-017): raises no error, and causes no mismatch when display starts in the
// browser.

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

afterEach(() => {
  vi.restoreAllMocks();
  document.body.innerHTML = "";
});

describe("Server rendering", () => {
  it("the artwork and the motion CSS are in the server-rendered HTML", () => {
    const html = renderToString(<EggSpinner variant="mono" size={40} />);
    expect(html).toContain('role="status"');
    expect(html).toContain('data-variant="mono"');
    expect(html).toContain("@keyframes rs-egg-wobble");
    expect(html).toContain("Loading…");
  });

  it("is empty when loading is false", () => {
    expect(renderToString(<EggSpinner loading={false} />)).toBe("");
  });

  it.each([
    ["default", <EggSpinner key="a" />],
    [
      "mono, size, speed, color",
      <EggSpinner key="b" variant="mono" size="3rem" speedMultiplier={1.5} color="teal" />,
    ],
    // A species as it is shipped: its own CSS goes into the page through a `<style>` inside the SVG,
    // which is where a mismatch would come from
    ["a shipped species, default", <LeopardGeckoSpinner key="c" />],
    [
      "a shipped species: mono, another morph and behavior, size, speed, colors, label",
      <LeopardGeckoSpinner
        key="d"
        variant="mono"
        morph="black-night"
        behavior="tongue-flick"
        size="10dvh"
        speedMultiplier={0.5}
        color=""
        secondaryColor="#fedcba"
        label="読み込み中"
      />,
    ],
  ])("hydration raises no mismatch warning (%s)", async (_name, element) => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const container = document.createElement("div");
    container.innerHTML = renderToString(element);
    document.body.appendChild(container);
    const before = container.innerHTML;

    const recoverable: unknown[] = [];
    await act(async () => {
      hydrateRoot(container, element, { onRecoverableError: (e) => recoverable.push(e) });
    });

    expect(recoverable).toEqual([]);
    expect(error).not.toHaveBeenCalled();
    expect(container.innerHTML).toBe(before);
  });
});
