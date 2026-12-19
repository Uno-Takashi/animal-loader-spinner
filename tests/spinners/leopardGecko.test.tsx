import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  LEOPARD_GECKO_CYCLE_SECONDS,
  LEOPARD_GECKO_INFO,
  LeopardGeckoSpinner,
} from "../../src/spinners/LeopardGecko";
import { expectSpinnerConventions, speciesCss } from "./helpers";

// specs/002-leopard-gecko/spec.md の要件のうち、構造で確かめられるもの。
// 見た目（輪郭 · 配色 · 動きの印象）は、PR に付ける動画と静止画で確かめる。

function setup(props = {}) {
  render(<LeopardGeckoSpinner {...props} />);
  const frame = screen.getByRole("status");
  return { frame, css: speciesCss(frame) };
}

describe("ヒョウモントカゲモドキ", () => {
  it("種の識別子は leopard-gecko", () => {
    expect(setup().frame.getAttribute("data-species")).toBe("leopard-gecko");
    expect(LEOPARD_GECKO_INFO.id).toBe("leopard-gecko");
    expect(LEOPARD_GECKO_INFO.spec).toBe("002-leopard-gecko");
  });

  it("全種共通の書き方を守り、1 周期は 4 秒", () => {
    expectSpinnerConventions(setup().css, "lg", LEOPARD_GECKO_CYCLE_SECONDS);
    expect(LEOPARD_GECKO_CYCLE_SECONDS).toBe(4);
  });

  it("FR-005: 尾は入れ子の節で、根元から先へ遅れて揺れる（波が先へ伝わる）", () => {
    const { frame, css } = setup();
    const segments = frame.querySelectorAll(".rs-lg-seg");
    expect(segments.length).toBeGreaterThanOrEqual(4);
    // 入れ子: どの節も、1 つ前の節の中にある
    segments.forEach((segment, i) => {
      if (i > 0) expect(segments[i - 1]?.contains(segment)).toBe(true);
    });
    // 遅れ: 先の節ほど、位相が遅い（負の遅れの絶対値が小さい）
    const delays = [...css.matchAll(/\.rs-lg-s\d\{[^}]*animation-delay:calc\(-([\d.]+)s/g)].map(
      (m) => Number(m[1]),
    );
    expect(delays.length).toBe(segments.length - 1);
    expect([...delays].sort((a, b) => b - a)).toEqual(delays);
    expect(css).toContain("@keyframes rs-lg-wag");
  });

  it("FR-006: 両眼にまぶたがあり、1 周期に 1 回だけ閉じる", () => {
    const { frame, css } = setup();
    expect(frame.querySelectorAll(".rs-lg-lid").length).toBe(2);
    expect(css).toMatch(/\.rs-lg-lid\{[^}]*animation:rs-lg-blink calc\(4s \/ var\(--rs-speed\)\)/);
    // 閉じている（scaleX(1)）のは周期のごく一部
    const blink = /@keyframes rs-lg-blink\{(.+?)\}\}/.exec(css)?.[1] ?? "";
    const closed = /([\d%,]+)\{transform:scaleX\(1\)/.exec(blink)?.[1] ?? "";
    const [from = Number.NaN, to = Number.NaN] = closed.split(",").map((v) => Number.parseFloat(v));
    expect(to - from).toBeLessThanOrEqual(5);
    expect(to - from).toBeGreaterThan(0);
    // 動きを止めたとき（アニメーション無し）は、眼を開けている
    expect(css).toMatch(/\.rs-lg-lid\{transform:scaleX\(0\)/);
  });

  it("FR-007: 尾先の震えは、周期の終わり近くの短い間だけ", () => {
    const { frame, css } = setup();
    expect(frame.querySelector(".rs-lg-rattle")).not.toBeNull();
    expect(css).toMatch(/@keyframes rs-lg-rattle\{0%,78%,94%,100%\{transform:rotate\(0deg\)\}/);
  });

  it("FR-004: 指は細い線で描き、指先を広げない（趾下薄板を描かない）", () => {
    const { frame, css } = setup();
    const toes = frame.querySelectorAll(".rs-lg-toe");
    expect(toes.length).toBe(4);
    // 塗りの無い細い線だけ。指先に円や楕円（吸盤状の表現）を置かない
    expect(css).toMatch(/\.rs-lg-toe\{fill:none;[^}]*stroke-width:1\.5/);
    toes.forEach((toe) => expect(toe.tagName.toLowerCase()).toBe("path"));
  });

  it("FR-009 · FR-010: カラーは黄色の体に暗色の斑、白黒は体がインクで斑と眼が抜き", () => {
    const color = setup().frame;
    expect(color.style.getPropertyValue("--rs-body")).toBe("#f0be3c");
    expect(color.style.getPropertyValue("--rs-spot")).toBe("#3a2a1c");
  });

  it("FR-010: 白黒は体と尾がインク、斑と眼が抜き", () => {
    const mono = setup({ variant: "mono" }).frame;
    expect(mono.style.getPropertyValue("--rs-body")).toBe("var(--rs-ink)");
    expect(mono.style.getPropertyValue("--rs-tail")).toBe("var(--rs-ink)");
    expect(mono.style.getPropertyValue("--rs-spot")).toBe("var(--rs-paper)");
    expect(mono.style.getPropertyValue("--rs-eye")).toBe("var(--rs-paper)");
  });
});
