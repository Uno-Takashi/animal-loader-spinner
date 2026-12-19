import { act } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { EggSpinner } from "../src/stories/fixtures/EggSpinner";

// サーバーでの描画（FR-017）: エラーにならず、ブラウザでの表示開始時に不一致を起こさない。

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

afterEach(() => {
  vi.restoreAllMocks();
  document.body.innerHTML = "";
});

describe("サーバーでの描画", () => {
  it("絵と動きの CSS が、サーバーで描画した HTML に入る", () => {
    const html = renderToString(<EggSpinner variant="mono" size={40} />);
    expect(html).toContain('role="status"');
    expect(html).toContain('data-variant="mono"');
    expect(html).toContain("@keyframes rs-egg-wobble");
    expect(html).toContain("Loading…");
  });

  it("loading が偽なら空", () => {
    expect(renderToString(<EggSpinner loading={false} />)).toBe("");
  });

  it.each([
    ["既定", <EggSpinner key="a" />],
    [
      "白黒 · 大きさ · 速さ · 色",
      <EggSpinner key="b" variant="mono" size="3rem" speedMultiplier={1.5} color="teal" />,
    ],
  ])("ハイドレーションで不一致の警告が出ない（%s）", async (_name, element) => {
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
